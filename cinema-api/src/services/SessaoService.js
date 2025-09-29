module.exports = (db) => {
  const sessaoRepository = require('../repositories/SessaoRepository')(db);
  const filmeService = require('./FilmeService')(db);

  return {
    getAllSessoes: async () => {
      return await sessaoRepository.findAll();
    },
    getSessaoById: async (id) => {
      const sessao = await sessaoRepository.findById(id);
      if (!sessao) throw new Error('Sessão não encontrada');
      return sessao;
    },
    getSessoesByFilmeId: async (filmeId) => {
      return await sessaoRepository.findByFilmeId(filmeId);
    },
    createSessao: async (sessao) => {
      // Validações
      await filmeService.getFilmeById(sessao.filmeId); // Filme existe
      const dataHora = new Date(sessao.dataHora);
      if (dataHora <= new Date()) {
        throw new Error('Data da sessão deve ser no futuro');
      }
      // Conflito de salas: checar se há outra sessão na mesma sala no mesmo tempo
      const sessoes = await sessaoRepository.findAll();
      const filme = await filmeService.getFilmeById(sessao.filmeId);
      const duracao = filme.duracaoMin * 60000; // ms
      const fimSessao = new Date(dataHora.getTime() + duracao);
      const conflito = sessoes.some(s => {
        if (s.sala !== sessao.sala) return false;
        const sStart = new Date(s.dataHora);
        const sEnd = new Date(sStart.getTime() + duracao); // Assumindo mesma duração
        return (dataHora < sEnd && fimSessao > sStart);
      });
      if (conflito) throw new Error('Conflito de sala');
      return await sessaoRepository.save(sessao);
    },
    updateSessao: async (id, sessao) => {
      await this.getSessaoById(id);
      // Repetir validações semelhantes ao create
      return await sessaoRepository.update(id, sessao);
    },
    deleteSessao: async (id) => {
      await this.getSessaoById(id);
      return await sessaoRepository.delete(id);
    },
  };
};
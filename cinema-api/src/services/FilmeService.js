module.exports = (db) => {
  const filmeRepository = require('../repositories/FilmeRepository')(db);

  return {
    getAllFilmes: async () => {
      return await filmeRepository.findAll();
    },
    getFilmeById: async (id) => {
      const filme = await filmeRepository.findById(id);
      if (!filme) throw new Error('Filme não encontrado');
      return filme;
    },
    createFilme: async (filme) => {
      // Validações simples
      if (!filme.titulo || filme.duracaoMin < 60) {
        throw new Error('Título obrigatório e duração mínima de 60 minutos');
      }
      return await filmeRepository.save(filme);
    },
    updateFilme: async (id, filme) => {
      await this.getFilmeById(id); // Verifica existência
      return await filmeRepository.update(id, filme);
    },
    deleteFilme: async (id) => {
      await this.getFilmeById(id);
      return await filmeRepository.delete(id);
    },
  };
};
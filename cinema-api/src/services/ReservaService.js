module.exports = (db) => {
  const reservaRepository = require('../repositories/ReservaRepository')(db);
  const sessaoService = require('./SessaoService')(db);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return {
    getAllReservas: async () => {
      return await reservaRepository.findAll();
    },
    getReservaById: async (id) => {
      const reserva = await reservaRepository.findById(id);
      if (!reserva) throw new Error('Reserva não encontrada');
      return reserva;
    },
    getReservasByEmail: async (email) => {
      return await reservaRepository.findByEmail(email);
    },
    createReserva: async (reserva) => {
      // Validações
      const sessao = await sessaoService.getSessaoById(reserva.sessaoId);
      if (new Date(sessao.dataHora) <= new Date()) {
        throw new Error('Sessão já passou');
      }
      if (!reserva.poltronas || reserva.poltronas.length === 0) {
        throw new Error('Poltronas obrigatórias');
      }
      if (!emailRegex.test(reserva.emailCliente)) {
        throw new Error('Email inválido');
      }
      // Checar assentos ocupados
      const reservasSessao = await reservaRepository.findBySessaoId(reserva.sessaoId);
      const ocupados = new Set();
      reservasSessao.forEach(r => r.poltronas.forEach(p => ocupados.add(p)));
      const conflito = reserva.poltronas.some(p => ocupados.has(p));
      if (conflito) throw new Error('Assento já ocupado');
      reserva.status = 'Ativa';
      return await reservaRepository.save(reserva);
    },
    updateReserva: async (id, reserva) => {
      await this.getReservaById(id);
      // Validações semelhantes se necessário
      return await reservaRepository.update(id, reserva);
    },
    deleteReserva: async (id) => {
      await this.getReservaById(id);
      return await reservaRepository.delete(id);
    },
  };
};
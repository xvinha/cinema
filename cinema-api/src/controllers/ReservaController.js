const express = require('express');

module.exports = (db) => {
  const router = express.Router();
  const reservaService = require('../services/ReservaService')(db);

  router.get('/', async (req, res) => {
    try {
      const reservas = await reservaService.getAllReservas();
      res.json(reservas);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  router.get('/:id', async (req, res) => {
    try {
      const reserva = await reservaService.getReservaById(req.params.id);
      res.json(reserva);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  });

  router.get('/cliente/:email', async (req, res) => {
    try {
      const reservas = await reservaService.getReservasByEmail(req.params.email);
      res.json(reservas);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  router.post('/', async (req, res) => {
    try {
      const reserva = await reservaService.createReserva(req.body);
      res.status(201).json(reserva);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  router.put('/:id', async (req, res) => {
    try {
      const reserva = await reservaService.updateReserva(req.params.id, req.body);
      res.json(reserva);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  router.delete('/:id', async (req, res) => {
    try {
      await reservaService.deleteReserva(req.params.id);
      res.status(204).send();
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  return router;
};
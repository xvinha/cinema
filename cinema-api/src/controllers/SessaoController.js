const express = require('express');

module.exports = (db) => {
  const router = express.Router();
  const sessaoService = require('../services/SessaoService')(db);

  router.get('/', async (req, res) => {
    try {
      const sessoes = await sessaoService.getAllSessoes();
      res.json(sessoes);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  router.get('/:id', async (req, res) => {
    try {
      const sessao = await sessaoService.getSessaoById(req.params.id);
      res.json(sessao);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  });

  router.get('/filme/:filmeId', async (req, res) => {
    try {
      const sessoes = await sessaoService.getSessoesByFilmeId(req.params.filmeId);
      res.json(sessoes);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  router.post('/', async (req, res) => {
    try {
      const sessao = await sessaoService.createSessao(req.body);
      res.status(201).json(sessao);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  router.put('/:id', async (req, res) => {
    try {
      const sessao = await sessaoService.updateSessao(req.params.id, req.body);
      res.json(sessao);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  router.delete('/:id', async (req, res) => {
    try {
      await sessaoService.deleteSessao(req.params.id);
      res.status(204).send();
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  return router;
};
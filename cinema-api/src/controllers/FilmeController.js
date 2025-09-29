const express = require('express');

module.exports = (db) => {
  const router = express.Router();
  const filmeService = require('../services/FilmeService')(db);

  router.get('/', async (req, res) => {
    try {
      const filmes = await filmeService.getAllFilmes();
      res.json(filmes);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  router.get('/:id', async (req, res) => {
    try {
      const filme = await filmeService.getFilmeById(req.params.id);
      res.json(filme);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  });

  router.post('/', async (req, res) => {
    try {
      const filme = await filmeService.createFilme(req.body);
      res.status(201).json(filme);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  router.put('/:id', async (req, res) => {
    try {
      const filme = await filmeService.updateFilme(req.params.id, req.body);
      res.json(filme);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  router.delete('/:id', async (req, res) => {
    try {
      await filmeService.deleteFilme(req.params.id);
      res.status(204).send();
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  return router;
};
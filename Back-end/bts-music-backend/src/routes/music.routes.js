
// src/routes/music.routes.js

const express = require('express');
const router = express.Router();

const musicController = require('../controllers/music.controller');

// Members API
router.get('/members', musicController.getMembers);

// Albums API
router.get('/albums', musicController.getAlbums);

// Single album API
router.get('/albums/:id', musicController.getAlbumById);

// Songs API
router.get('/songs', musicController.getSongs);

module.exports = router;

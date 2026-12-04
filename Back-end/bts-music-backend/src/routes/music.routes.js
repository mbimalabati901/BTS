const express = require('express');
const router = express.Router();

const musicController = require('../controllers/music.controller');

router.get('/members', musicController.getMembers);
router.get('/albums', musicController.getAlbums);
router.get('/albums/:id', musicController.getAlbumById);
router.get('/songs', musicController.getSongs);

module.exports = router;
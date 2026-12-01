// src/controllers/music.controller.js

const musicService = require("../services/music.service");

// GET all members
const getMembers = (req, res) => {
  try {
    const members = musicService.getAllMembers();

    res.status(200).json({
      success: true,
      message: "Members fetched successfully",
      data: members,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch members",
    });
  }
};

// GET all albums
const getAlbums = (req, res) => {
  try {
    const albums = musicService.getAllAlbums();

    res.status(200).json({
      success: true,
      message: "Albums fetched successfully",
      data: albums,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch albums",
    });
  }
};

// GET album by ID
const getAlbumById = (req, res) => {
  try {
    const album = musicService.getAlbumById(req.params.id);

    if (!album) {
      return res.status(404).json({
        success: false,
        message: "Album not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Album fetched successfully",
      data: album,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch album",
    });
  }
};

// GET all songs
const getSongs = (req, res) => {
  try {
    const songs = musicService.getAllSongs();

    res.status(200).json({
      success: true,
      message: "Songs fetched successfully",
      data: songs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch songs",
    });
  }
};

module.exports = {
  getMembers,
  getAlbums,
  getAlbumById,
  getSongs,
};

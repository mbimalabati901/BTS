const musicService = require("../services/music.service");

const getMembers = (req, res) => {
  const members = musicService.getAllMembers();

  res.status(200).json({
    success: true,
    message: "Members fetched successfully",
    data: members
  });
};

const getAlbums = (req, res) => {
  const albums = musicService.getAllAlbums();

  res.status(200).json({
    success: true,
    message: "Albums fetched successfully",
    data: albums
  });
};

const getAlbumById = (req, res) => {
  const album = musicService.getAlbumById(req.params.id);

  if (!album) {
    return res.status(404).json({
      success: false,
      message: "Album not found",
      data: null
    });
  }

  res.status(200).json({
    success: true,
    message: "Album fetched successfully",
    data: album
  });
};

const getSongs = (req, res) => {
  const songs = musicService.getAllSongs();

  res.status(200).json({
    success: true,
    message: "Songs fetched successfully",
    data: songs
  });
};

module.exports = {
  getMembers,
  getAlbums,
  getAlbumById,
  getSongs
};
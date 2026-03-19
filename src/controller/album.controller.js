const albumModel = require("../models/album.model");

const createAlbum = async (req, res) => {
  try {
    const { title, musics } = req.body;
    const artist = req.artist;

    const album = await albumModel.create({
      title,
      musics,
      artist: artist.id,
    });

    return res.status(201).json({
      message: "Album created successfully",
      album,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

const getAlbums = async (req, res) => {
  try {
    const albums = await albumModel.find();
    if (!albums) return res.status(404).json({ message: "No albums found" });

    return res.status(200).json({
      message: "All albums fetched successfully",
      albums,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

const removeAlbum = async (req, res) => {
  try {
    const id = req.params.id;
    await albumModel.deleteOne({ _id: id });

    return res.status(200).json({ message: "Album deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createAlbum, getAlbums, removeAlbum };

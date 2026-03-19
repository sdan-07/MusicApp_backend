const musicModel = require("../models/music.model");
const storageService = require("../services/storage.service");

const publishMusic = async (req, res) => {
  try {
    //store to db
    const audio = req.file.buffer;
    const { title } = req.body;

    const result = await storageService.uploadFile(audio);
    const decoded = req.artist;

    const music = await musicModel.create({
      audio: result.url,
      title,
      artist: decoded.id,
    });

    return res.status(201).json({
      message: "Music published successfully",
      music,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

const getMusics = async (_, res) => {
  try {
    const musics = await musicModel.find();
    if (musics.length === 0)
      return res.status(404).json({ message: "No musics found" });

    return res.status(200).json({
      message: "All musics fetched successfully",
      musics,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

const getMusicsById = async (req, res) => {
  try {
    const id = req.params.id;
    const musicData = await musicModel.findOne({ _id: id });
    if (!musicData)
      return res.status(404).json({ message: "Music does not exist" });

    return res.status(200).json({
      message: "Music fetched successfully",
      music: musicData,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

const removeMusic = async (req, res) => {
  try {
    const id = req.params.id;
    await musicModel.deleteOne({ _id: id });

    return res.status(200).json({ message: "Music deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = { publishMusic, getMusics, getMusicsById, removeMusic };

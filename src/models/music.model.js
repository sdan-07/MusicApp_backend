const mongoose = require("mongoose");

const musicSchema = mongoose.Schema({
  audio: String,
  title: String,
  artist: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
  },
});

const musicModel = mongoose.model("musics", musicSchema);

module.exports = musicModel;

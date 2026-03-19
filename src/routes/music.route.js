const express = require("express");
const router = express.Router();

//imports
const musicController = require("../controller/music.controller");
const albumController = require("../controller/album.controller");
const authMiddleware = require("../middlewares/auth.middleware");

//middleware
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

//routes
router.post(
  "/publish",
  authMiddleware.requireArtist,
  upload.single("audio"),
  musicController.publishMusic
);

router.post(
  "/create_album",
  authMiddleware.requireArtist,
  upload.none(),
  albumController.createAlbum
);

router.get(
  "/fetch_albums",
  authMiddleware.requireArtist,
  upload.none(),
  albumController.getAlbums
);

router.get(
    "/", 
    upload.none(), 
    musicController.getMusics
);

router.get(
    "/fetch_music/:id", 
    upload.none(), 
    musicController.getMusicsById
);

router.delete(
  "/remove_song/:id",
  authMiddleware.requireArtist,
  upload.none(),
  musicController.removeMusic
);

router.delete(
    "/remove_album/:id",
    authMiddleware.requireArtist,
    upload.none(),
    albumController.removeAlbum
)

module.exports = router;

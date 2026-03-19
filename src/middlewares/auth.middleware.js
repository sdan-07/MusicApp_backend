const jwt = require("jsonwebtoken");

const requireArtist = async (req, res, next) => {
  try {
    //token exist
    const token = req.cookies.token;
    if (!token) {
      return res.status(403).json({ message: "Artist needs to be logged in" });
    }

    //verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
      if (decoded.role !== "artist") {
        return res.status(403).json({ message: "User don't have access" });
      }
      req.artist = decoded;
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: "JWT Malformed" });
    }

    next();
    return null;
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = { requireArtist };

const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const register = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    //check for unique fields
    const isUserAlreadyExist = await userModel.findOne({
      $or: [{ username }, { email }],
    });
    if (isUserAlreadyExist)
      return res
        .status(409)
        .json({ message: "Username or email already been used" });

    //password hashing
    const hash = await bcrypt.hash(password, 10);

    const userData = await userModel.create({
      username,
      email,
      password: hash,
      role,
    });

    //token generation and storing to cookies
    const token = jwt.sign(
      {
        id: userData._id,
        role: userData.role,
      },
      process.env.JWT_SECRET,
    );

    res.cookie("token", token);

    return res.status(201).json({
      message: "User registered successfully",
      user: userData,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server Error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid user" });

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid)
      return res.status(401).json({ message: "Invalid user" });

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
    );

    res.cookie("token", token);

    //artist logs in
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    return res
      .status(200)
      .json({ message: `${decoded.role} logged in succesfully` });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server Error" });
  }
};

const logout = (_, res) => {
  try {
    res.clearCookie("token");
    res.status(200).json({ message: "User logged out" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { register, login, logout };

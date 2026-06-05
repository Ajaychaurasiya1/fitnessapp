const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const authUser = async (req, res, next) => {
  const { authorization } = req.headers;

  // 1️⃣ Header missing
  if (!authorization) {
    return res.status(401).json({ error: "Authorization token required" });
  }

  // 2️⃣ Wrong format
  if (!authorization.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Invalid authorization format" });
  }

  try {
    // 3️⃣ Extract token safely
    const token = authorization.split(" ")[1];

    // 4️⃣ Verify token
    const { _id } = jwt.verify(token, process.env.JWT_SECRET);

    // 5️⃣ Attach user
    req.user = await User.findById(_id).select("_id");

    next();
  } catch (error) {
    console.error("Auth error:", error.message);
    res.status(401).json({ error: "Request is not authorized" });
  }
};

module.exports = authUser;

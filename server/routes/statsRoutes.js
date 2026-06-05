const express = require("express");
const authUser = require("../middleware/userMiddleware");
const { getStats } = require("../controllers/statsController");

const router = express.Router();

router.use(authUser);
router.get("/", getStats);

module.exports = router;

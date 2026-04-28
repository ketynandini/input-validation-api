const express = require("express");
const router = express.Router();

const validateUser = require("../middleware/validateUser");
const { register } = require("../controllers/authController");

// POST /api/register
router.post("/register", validateUser, register);

module.exports = router;

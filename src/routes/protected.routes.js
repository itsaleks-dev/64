const express = require("express");
const ensureAuth = require("../middleware/ensureAuth");

const router = express.Router();

router.get("/", ensureAuth, (req, res) => {
  res.json({
    message: "Protected content",
    user: req.user,
  });
});

module.exports = router;

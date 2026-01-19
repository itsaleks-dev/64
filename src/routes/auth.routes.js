const express = require("express");
const bcrypt = require("bcrypt");
const passport = require("passport");
const users = require("../data/users");

const router = express.Router();

router.post("/register", async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  const exists = users.find((u) => u.email === email.toLowerCase().trim());
  if (exists) {
    return res.status(409).json({ message: "User already exists" });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = {
    id: Date.now().toString(),
    email: email.toLowerCase().trim(),
    passwordHash,
  };

  users.push(user);

  req.login(user, () => {
    res.status(201).json({
      message: "Registered and logged in",
      user: { id: user.id, email: user.email },
    });
  });
});

router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(401).json({ message: info?.message || "Login failed" });
    }

    req.logIn(user, () => {
      res.json({
        message: "Logged in",
        user: { id: user.id, email: user.email },
      });
    });
  })(req, res, next);
});

router.post("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.session.destroy(() => {
      res.clearCookie("sid");
      res.json({ message: "Logged out" });
    });
  });
});

module.exports = router;

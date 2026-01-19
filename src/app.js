require("dotenv").config();
const express = require("express");
const session = require("express-session");
const passport = require("passport");
const morgan = require("morgan");

const configurePassport = require("./config/passport");
const authRoutes = require("./routes/auth.routes");
const protectedRoutes = require("./routes/protected.routes");

const app = express();

app.use(express.json());
app.use(morgan("dev"));

configurePassport();

app.use(
  session({
    name: "sid",
    secret: process.env.SESSION_SECRET || "dev_secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60,
    },
  }),
);

app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => {
  console.log("session id:", req.sessionID);
  console.log("user:", req.user || null);
  next();
});

app.get("/", (req, res) => res.json({ ok: true }));
app.use("/auth", authRoutes);
app.use("/protected", protectedRoutes);

app.get("/me", (req, res) => {
  console.log("/me isAuthenticated:", req.isAuthenticated());
  if (!req.isAuthenticated()) {
    return res.json({ authenticated: false });
  }
  res.json({ authenticated: true, user: req.user });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on :${PORT}`));

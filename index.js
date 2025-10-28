const express = require("express");
const app = express();
const connectDB = require("./config/db");
const path = require("path");
const session = require("express-session");
require("dotenv").config();

const port = process.env.PORT || 3000;

// ====== IMPORT ROUTES ======
const authRoutes = require("./routes/authRoutes");
const bukuRoutes = require("./routes/bukuRoutes");
const peminjamanRoutes = require("./routes/peminjamanRoutes");
const generateLaporanRoutes = require("./routes/generateLaporanRoutes"); // ✅ route baru

// ====== CONNECT DATABASE ======
connectDB();

// ====== SETUP VIEW ENGINE ======
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ====== STATIC FILES ======
app.use(express.static(path.join(__dirname, "public")));

// ====== BODY PARSER ======
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ====== SESSION ======
app.use(
  session({
    secret: "secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 1000 * 60 * 60 }, // 1 jam
  })
);

// ====== MIDDLEWARE UNTUK USER SESSION DI EJS ======
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// ====== ROUTES ======
app.use("/auth", authRoutes);
app.use("/buku", bukuRoutes);
app.use("/peminjaman", peminjamanRoutes);
app.use("/generate", generateLaporanRoutes); 

// ====== DEFAULT ROUTE ======
app.get("/", (req, res) => res.redirect("/auth/login"));

// ====== START SERVER ======
app.listen(port, () => console.log(`✅ Server berjalan di http://localhost:${port}`));

const express = require("express");
const app = express();
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const path = require("path");
dotenv.config();
console.log("PORT:", process.env.PORT);
console.log("MONGODB_URI:", process.env.MONGODB_URI);
console.log("SECRET:", process.env.SECRET);

const router = express.Router();

app.use(express.json());
app.use(cors({
  origin: ["http://localhost:3000", "https://recipe-app-mern.onrender.com"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

const config = require("./db/config");
const Home = require("./controllers/controller");
const LoginRoute = require("./routes/LoginRoute");
const RegisterRoute = require("./routes/RegisterRoute");
const verifyToken = require("./Middleware/middleware");
const RecipeRoute = require("./routes/RecipeRoute");
const ForgotPassword = require("./routes/forgotPassword");
const ChatRoute = require("./routes/ChatRoute");

app.use("/auth", LoginRoute);
app.use("/auth", RegisterRoute);
app.use("/auth", RecipeRoute);
app.use("/auth/chat", ChatRoute);
app.use("/auth", router);
app.use("/auth", ForgotPassword);

router.get("/", verifyToken, Home.Home);

module.exports = router;

// Serve frontend static files
app.use(express.static(path.join(__dirname, "../client/my-app/build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/my-app/build", "index.html"));
});

if (config) {
  app.listen(process.env.PORT || 2000, () => {
    console.log(`Server Started on port ${process.env.PORT || 2000}`);
  });
}

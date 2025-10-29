const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const PORT = 3000;
const cors = require("cors");
// Routes Which is required
const userRoutes = require("./routes/user.routes");
const adminRoutes = require("./routes/admin.routes");

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Welcome to the User Management System");
});

app.use("/", userRoutes);

app.listen(PORT, () => {
  console.log(`Server is running at ${PORT}`);
});

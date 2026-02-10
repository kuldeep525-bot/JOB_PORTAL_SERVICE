import express from "express";
import dotenv from "dotenv";
import dbConnection from "./src/config/db.js";
import userRoute from "./src/routes/user.routes.js";
import companyRoute from "./src/routes/company.routes.js";
import adminRoute from "./src/routes/admin.routes.js";
import recuriterRoute from "./src/routes/recuriter.routes.js";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();
app.use(cookieParser());
app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

const port = 3000;

//rote middleware
app.use("/api/v1/user", userRoute);
app.use("/api/v1/company", companyRoute);
app.use("/api/v1/admin", adminRoute);
app.use("/api/v1/recuriter", recuriterRoute);
app.get("/", (req, res) => {
  res.send("hello world");
});

const startServer = async () => {
  try {
    await dbConnection();
    app.listen(port, () => {
      console.log(`port running on ${port}`);
    });
  } catch (error) {
    console.error("Failed to start server", error);
  }
};

startServer();

import express from "express";
import {
  filterJobs,
  login,
  logout,
  register,
  viewJobs,
} from "../controllers/user.controllers.js";
import { authenticate } from "../middleware/auth.middleware.js";

const route = express.Router();

route.post("/register", register);
route.post("/login", login);
route.post("/logout", logout);
route.get("/job", viewJobs);
route.get("/filter", filterJobs);
export default route;

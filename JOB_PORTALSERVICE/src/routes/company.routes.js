import express from "express";
import {
  createCompany,
  updateComapny,
  viewCompany,
} from "../controllers/company.controllers.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { checkBlocked } from "../middleware/blocked.middleware.js";

const route = express.Router();

route.post("/create", authenticate, checkBlocked, createCompany);
route.get("/view", authenticate, checkBlocked, viewCompany);
route.put("/update", authenticate, checkBlocked, updateComapny);

export default route;

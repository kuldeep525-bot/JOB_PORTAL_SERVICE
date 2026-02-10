import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import {
  adminBlock,
  adminUnBlock,
  getAllCompany,
} from "../controllers/admin.controllers.js";
import { authorizeRole } from "../middleware/role.middleware.js";

const route = express.Router();

route.get("/getall", authenticate, authorizeRole, getAllCompany);
route.patch("/blocked/:id", authenticate, authorizeRole, adminBlock);
route.patch("/unblocked/:id", authenticate, authorizeRole, adminUnBlock);

export default route;

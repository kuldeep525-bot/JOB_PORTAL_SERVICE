import express from "express";
import {
  createJob,
  deleteJob,
  updateJob,
  viewApplicants,
} from "../controllers/recuriter.controllers.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { checkBlocked } from "../middleware/blocked.middleware.js";

const route = express.Router();

route.post("/create", authenticate, checkBlocked, createJob);
route.put("/update/:jobId", authenticate, checkBlocked, updateJob);
route.delete("/delete/:jobId", authenticate, checkBlocked, deleteJob);
route.get("/view/:jobId", authenticate, checkBlocked, viewApplicants);

export default route;

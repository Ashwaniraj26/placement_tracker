import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  addCompany,
  getCompanies,
  updateCompany,
  deleteCompany
} from "../controllers/companyController.js";

const router = express.Router();

router.route("/")
  .post(protect, addCompany)
  .get(protect, getCompanies);

router.route("/:id")
  .put(protect, updateCompany)
  .delete(protect, deleteCompany);

export default router;

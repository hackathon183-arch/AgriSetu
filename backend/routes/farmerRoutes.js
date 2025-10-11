import express from "express";
import multer from "multer";
import {
  registerFarmer,
  loginFarmer,
  getFarmerProfile,
  createCrop,    
  getAllCrops,  
  updateCrop,
} from "../controllers/farmerController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
const upload = multer();


router.post("/register", registerFarmer);
router.post("/login", loginFarmer);
router.get("/profile", protect, getFarmerProfile);

router.route("/crops")
  .get(protect, getAllCrops) 
  .post(protect, upload.array('photos', 4), createCrop);

router.route("/crops/:id")
  .put(protect, upload.array('photos', 4), updateCrop);
export default router;

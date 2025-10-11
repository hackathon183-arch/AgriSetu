import express from "express";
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

/**
 * @route   POST /api/farmers/register
 * @desc    Register a new farmer
 * @access  Public
 */
router.post("/register", registerFarmer);

/**
 * @route   POST /api/farmers/login
 * @desc    Login an existing farmer
 * @access  Public
 */
router.post("/login", loginFarmer);

/**
 * @route   GET /api/farmers/profile
 * @desc    Get logged-in farmer’s profile
 * @access  Private
 */
router.get("/profile", protect, getFarmerProfile);

/**
 * @route   GET /api/farmers/crops
 * @desc    Get all crops for a farmer
 * @access  Private
 */
router.get("/crops", protect, getAllCrops); 

router.route("/crops")
  .get(protect, getAllCrops)   
  .post(protect, createCrop);

router.route("/crops/:id")
  .put(protect, updateCrop); 
export default router;

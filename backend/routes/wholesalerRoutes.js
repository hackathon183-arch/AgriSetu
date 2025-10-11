import express from "express";
import { 
  registerWholesaler,         
  loginWholesaler,           
  getAvailableCrops 
} from "../controllers/wholesalerController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();


router.post("/register", registerWholesaler);


router.post("/login", loginWholesaler);



router.get("/crops/available", protect, getAvailableCrops);


export default router;
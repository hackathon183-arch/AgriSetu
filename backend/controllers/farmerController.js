import Farmer from "../models/Farmer.js";
import Crop from '../models/Crop.js';
import asyncHandler from 'express-async-handler';
import jwt from "jsonwebtoken";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};


export const registerFarmer = async (req, res) => {
  const { name, email, password, state, district, tehsil, village } = req.body;

  try {
    
    const farmerExists = await Farmer.findOne({ email });
    if (farmerExists) {
      return res.status(400).json({ message: "Farmer already exists" });
    }

  
 const farmer = await Farmer.create({ name, email, password, state, district, tehsil, village });
if (farmer) {
  const savedFarmer = await Farmer.findById(farmer._id).select("-password");
  res.status(201).json({
    _id: savedFarmer._id,
    name: savedFarmer.name,
    email: savedFarmer.email,
    state: savedFarmer.state,
    district: savedFarmer.district,
    tehsil: savedFarmer.tehsil,
    village: savedFarmer.village,
    token: generateToken(savedFarmer._id),
  });
}

    else {
      res.status(400).json({ message: "Invalid farmer data" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error: " + error.message });
  }
};


export const loginFarmer = async (req, res) => {
  const { email, password } = req.body;

  try {
    const farmer = await Farmer.findOne({ email });

    if (!farmer) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await farmer.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({
      _id: farmer._id,
      name: farmer.name,
      email: farmer.email,
      state: farmer.state,
      district: farmer.district,
      tehsil: farmer.tehsil,
      village: farmer.village,
      token: generateToken(farmer._id),
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error: " + error.message });
  }
};


export const getFarmerProfile = async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.farmer._id).select("-password");
    if (farmer) {
      res.json(farmer);
    } else {
      res.status(404).json({ message: "Farmer not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error: " + error.message });
  }
};

export const getAllCrops = asyncHandler(async (req, res) => {
  const crops = await Crop.find({ farmer: req.farmer._id });
  
  if (crops) {
    res.status(200).json(crops);
  } else {
    res.status(200).json([]);
   
  }
});


export const createCrop = asyncHandler(async (req, res) => {
 
  const { name, quantity, price, state, district, tehsil, village, harvestDate, qualityGrade } = req.body;

  if (!name || !quantity || !price || !village) {
    res.status(400);
    throw new Error("Please fill all required fields");
  }

  const crop = await Crop.create({
    farmer: req.farmer._id,
    name,
    quantity,
    price,
    state,
    district,
    tehsil,
    village,
    harvestDate,
    qualityGrade, 
  });

  if (crop) {
    res.status(201).json(crop);
  } else {
    res.status(400);
    throw new Error("Invalid crop data");
  }
});


export const updateCrop = asyncHandler(async (req, res) => {
  const crop = await Crop.findById(req.params.id);

  if (!crop) {
    res.status(404);
    throw new Error("Crop not found");
  }

 
  if (crop.farmer.toString() !== req.farmer._id.toString()) {
    res.status(401);
    throw new Error("User not authorized to update this crop");
  }

  const updatedCrop = await Crop.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.status(200).json(updatedCrop);
});
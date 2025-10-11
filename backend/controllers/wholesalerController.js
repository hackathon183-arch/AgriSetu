import asyncHandler from 'express-async-handler';
import jwt from 'jsonwebtoken';
import Wholesaler from '../models/Wholesaler.js'; 
import Crop from '../models/Crop.js';


const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};


export const registerWholesaler = asyncHandler(async (req, res) => {
  const { businessName, contactPerson, phone, password, state, district, tehsil, city } = req.body;

  
  const wholesalerExists = await Wholesaler.findOne({ phone });

  if (wholesalerExists) {
    res.status(400);
    throw new Error('Wholesaler with this phone number already exists');
  }

  const wholesaler = await Wholesaler.create({
    businessName,
    contactPerson,
    phone,
    password,
    state,
    district,
    tehsil,
    city,
  });

  if (wholesaler) {
    res.status(201).json({
      _id: wholesaler._id,
      businessName: wholesaler.businessName,
      contactPerson: wholesaler.contactPerson,
      phone: wholesaler.phone,
      state: wholesaler.state,
      district: wholesaler.district,
      token: generateToken(wholesaler._id), 
    });
  } else {
    res.status(400);
    throw new Error('Invalid wholesaler data');
  }
});


export const loginWholesaler = asyncHandler(async (req, res) => {
  const { phone, password } = req.body;

  
  const wholesaler = await Wholesaler.findOne({ phone });

  
  if (wholesaler && (await wholesaler.matchPassword(password))) {
    res.json({
      _id: wholesaler._id,
      businessName: wholesaler.businessName,
      contactPerson: wholesaler.contactPerson,
      phone: wholesaler.phone,
      state: wholesaler.state,
      district: wholesaler.district,
      token: generateToken(wholesaler._id), 
    });
  } else {
    res.status(401);
    throw new Error('Invalid phone number or password');
  }
});



export const getAvailableCrops = asyncHandler(async (req, res) => {
  
  const crops = await Crop.find({ status: 'available' })
    .populate('farmer', 'name state district village')
    .sort({ createdAt: -1 }); 
  res.status(200).json(crops);
});
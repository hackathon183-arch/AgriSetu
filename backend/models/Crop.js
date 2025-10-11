import mongoose from "mongoose";

const cropSchema = new mongoose.Schema(
  {
   
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Farmer", 
    },
    name: {
      type: String,
      required: [true, "Please add a crop name"],
    },
    quantity: {
      type: Number,
      required: [true, "Please add a quantity"],
    },
    price: {
      type: Number,
      required: [true, "Please add a price"],
    },
    state: {
      type: String,
      required: true,
    },
    district: {
      type: String,
      required: true,
    },
    tehsil: {
      type: String,
      required: true,
    },
    village: {
      type: String,
      required: true,
    },
    harvestDate: {
      type: Date,
      required: true,
    },
    qualityGrade: {  
      type: String,
      default: 'A',
    },
    photos: {
      type: [String], 
      default: [],
    },
    status: {
      type: String,
      default: "available",
    },
  },
  {
    timestamps: true, 
  }
);

const Crop = mongoose.model("Crop", cropSchema);

export default Crop;
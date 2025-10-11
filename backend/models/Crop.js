import mongoose from "mongoose";

const cropSchema = new mongoose.Schema(
  {
    // Link to the farmer who created this crop
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Farmer", // This connects it to your Farmer model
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
    photos: {
      type: [String], // An array of strings (which will be image URLs)
      default: [],
    },
    status: {
      type: String,
      default: "available",
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

const Crop = mongoose.model("Crop", cropSchema);

export default Crop;
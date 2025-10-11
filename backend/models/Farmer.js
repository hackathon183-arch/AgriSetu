import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Crop from './Crop.js';

const farmerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    state: { type: String, required: true },
    district: { type: String, required: true },
    tehsil: { type: String, required: true },
    village: { type: String },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);


farmerSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});


farmerSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

farmerSchema.pre("remove", async function (next) {
  try {
    await Crop.deleteMany({ farmer: this._id });
    next();
  } catch (error) {
    next(error);
  }
});

const Farmer = mongoose.model("Farmer", farmerSchema);
export default Farmer;

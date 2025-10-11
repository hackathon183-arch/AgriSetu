import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const wholesalerSchema = new mongoose.Schema({
  businessName: { type: String, required: true },
  contactPerson: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  state: { type: String, required: true },
  district: { type: String, required: true },
  tehsil: { type: String, required: true },
  city: { type: String, required: true },
}, {
  timestamps: true,
});


wholesalerSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});


wholesalerSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const Wholesaler = mongoose.model('Wholesaler', wholesalerSchema);

export default Wholesaler;
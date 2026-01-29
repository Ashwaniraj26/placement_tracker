import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  companyName: {
    type: String,
    required: true
  },
  role: {
    type: String
  },
  status: {
    type: String,
    enum: ["Applied", "Interview", "Selected", "Rejected"],
    default: "Applied"
  },
  notes: {
    type: String
  }
}, { timestamps: true });

const Company = mongoose.model("Company", companySchema);

export default Company;

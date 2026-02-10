import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    CompanyName: {
      type: String,
      lowercase: true,
      required: true,
      trim: true,
    },

    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    status: {
      type: String,
      enum: ["active", "blocked"],
      default: "active",
    },
    location: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
    },
  },
  { timestamps: true },
);

const Company = mongoose.model("Company", companySchema);
export default Company;

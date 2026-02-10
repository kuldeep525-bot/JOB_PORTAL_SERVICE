import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "please fill the title"],
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, "please fill the description"],
      lowercase: true,
      trim: true,
    },
    skills: [
      {
        type: String,
        lowercase: true,
        trim: true,
      },
    ],
    salary: {
      type: Number,
    },
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    applicants: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        status: {
          type: String,
          enum: ["APPLIED", "SHORTLISTED", "REJECTED"],
          default: "APPLIED",
        },
        appliedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    status: {
      type: String,
      enum: ["OPEN", "CLOSED"],
      default: "OPEN",
    },
  },
  { timestamps: true },
);

const Job = mongoose.model("Job", jobSchema);
export default Job;

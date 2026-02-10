import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      lowercase: true,
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Please fill your email"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email",
      ],
    },

    password: {
      type: String,
      required: [true, "Please fill your password"],
      minlength: 6,
      select: false,
    },

    role: {
      type: String,
      enum: ["USER", "RECRUITER", "ADMIN"],
      default: "USER",
    },

    resume: {
      type: String, // cloudinary url
      default: null,
    },

    isBlocked: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User", UserSchema);

export default User;

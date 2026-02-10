import jwt from "jsonwebtoken";
import User from "../models/user.models.js";
const JWT_SECRECT = "kuldeep_525";

export const authenticate = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "please login first" });
    }

    const decoded = jwt.verify(token, JWT_SECRECT);
    //ab hum sirif main data lna db se jo huma need hai
    const user = await User.findById(decoded.userId).select(
      "_id name email role isBlocked",
    );

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "user not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

export const authorizeRole = async (req, res, next) => {
  try {
    if (!req.user) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized access" });
    }

    //role check

    if (req.user.role !== "ADMIN") {
      return res
        .status(403)
        .json({ success: false, message: "Admin access only" });
    }
    next();
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({ success: false, message: "server error" });
  }
};

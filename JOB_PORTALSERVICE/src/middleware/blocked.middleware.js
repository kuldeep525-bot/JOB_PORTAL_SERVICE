export const checkBlocked = async (req, res, next) => {
  //DB hit nahi, req.user se direct check
  if (req.user.isBlocked === true) {
    return res.status(403).json({
      sucess: false,
      message: "User blocked by admin,contact please admin",
    });
  }
  next();
};

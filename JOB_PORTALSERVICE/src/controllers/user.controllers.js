import User from "../models/user.models.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Company from "../models/company.models.js";
import Job from "../models/job.models.js";

const JWT_SECRECT = "kuldeep_525";

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    //validation
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    //check the user already register or not
    const user = await User.findOne({ email });

    if (user) {
      return res
        .status(422)
        .json({ success: false, message: "email already register" });
    }

    //uses bcyrpt to hash password

    const hashPassword = await bcrypt.hash(password, 10);

    //now save data to the database

    const dataStore = await User.create({
      name,
      email,
      password: hashPassword,
      role:
        role === "ADMIN"
          ? "ADMIN"
          : role === "RECRUITER"
            ? "RECRUITER"
            : "USER",
    });

    res.status(201).json({
      success: true,
      message: "User register successfully",
      dataStore,
    });
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({ success: false, message: "server error" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    //validation
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const user = await User.findOne({ email }).select("+password");

    //check the user already register or not
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "invalid creaditional" });
    }
    //comparing password
    const matchPassword = await bcrypt.compare(password, user.password);

    if (!matchPassword) {
      return res
        .status(401)
        .json({ success: false, message: "invalid creaditional" });
    }

    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role,
      },
      JWT_SECRECT,
      { expiresIn: "1d" },
    );

    //set cookie

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
    });

    res.status(200).json({
      success: true,
      message: "User login successfully",
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({ success: false, message: "server error" });
  }
};

export const logout = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "please login first" });
    }

    res.clearCookie("token");
    res.status(201).json({ success: true, message: "logout sucessfully" });
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({ success: false, message: "server error" });
  }
};

export const viewJobs = async (req, res) => {
  try {
    // fetch only OPEN jobs
    const jobs = await Job.find({ status: "OPEN" })
      .populate({
        path: "companyId",
        match: { status: "active" },
        select: "CompanyName location",
      })
      .select("-applicants -recruiterId")
      .sort({ createdAt: -1 });

    // remove jobs whose company is blocked
    const activeCompanyJobs = jobs.filter((job) => job.companyId !== null);

    if (activeCompanyJobs.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No jobs available right now",
        totalJobs: 0,
        jobs: [],
      });
    }

    return res.status(200).json({
      success: true,
      message: "Open jobs fetched successfully",
      totalJobs: activeCompanyJobs.length,
      jobs: activeCompanyJobs,
    });
  } catch (error) {
    console.log("viewJobs error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const filterJobs = async (req, res) => {
  try {
    const { location, skills, minSalary, maxSalary } = req.query;

    const jobFilter = { status: "OPEN" };

    if (skills) {
      const skillsArray = skills.split(",").map((s) => s.trim().toLowerCase());
      jobFilter.skills = { $in: skillsArray };
    }

    if (minSalary || maxSalary) {
      jobFilter.salary = {};
      if (minSalary) jobFilter.salary.$gte = Number(minSalary);
      if (maxSalary) jobFilter.salary.$lte = Number(maxSalary);
    }

    const jobs = await Job.find(jobFilter)
      .populate({
        path: "companyId",
        match: {
          status: "active",
          ...(location && { location: location.toLowerCase() }),
        },
        select: "CompanyName location",
      })
      .select("-applicants -recruiterId");

    const activeCompanyJobs = jobs.filter((job) => job.companyId !== null);

    return res.status(200).json({
      success: true,
      totalJobs: activeCompanyJobs.length,
      jobs: activeCompanyJobs,
    });
  } catch (error) {
    console.log("filterJobs error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

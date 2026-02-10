import Company from "../models/company.models.js";
import Job from "../models/job.models.js";

export const createJob = async (req, res) => {
  try {
    const { title, description, skills, salary } = req.body;
    const user = req.user; //auth middleware se

    //validation
    if (!title || !description || !skills || !salary) {
      return res
        .status(401)
        .json({ success: false, message: "please fill the all the detail" });
    }

    //check it is recruiter or not
    if (user.role !== "RECRUITER") {
      return res.status(403).json({
        success: false,
        message: "Only recruiter can create a job",
      });
    }

    //find recruiter by recruiter id
    const company = await Company.findOne({ recruiterId: user._id });

    //company exist or not
    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found for this recruiter",
      });
    }

    //check company active or not
    if (company.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Blocked company cannot create jobs",
      });
    }
    const job = await Job.create({
      title,
      description,
      skills,
      salary,
      companyId: company._id,
      recruiterId: user._id,
    });

    res
      .status(201)
      .json({ success: true, message: "job created successfully", job });
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({ success: false, message: "server error" });
  }
};

export const updateJob = async (req, res) => {
  try {
    //firstly check it is recruiter or not
    const user = req.user;
    const { jobId } = req.params;

    //role check
    if (user.role !== "RECRUITER") {
      return res.status(403).json({
        success: false,
        message: "Only recruiter can update a job",
      });
    }

    //FIND compnay BY RECRUITER ID
    const company = await Company.findOne({ recruiterId: user._id });
    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found for this recruiter",
      });
    }

    //check company active or not
    if (company.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Blocked company cannot create jobs",
      });
    }

    //find job valid or not by recruiter Id
    const job = await Job.findOne({
      _id: jobId,
      recruiterId: user._id,
    }).populate("recruiterId", "name email");

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found or deleted",
      });
    }

    if (job.status !== "OPEN") {
      return res.status(403).json({
        success: false,
        message: "Hiring is now closed",
      });
    }

    //now updated
    job.title = req.body.title || job.title;
    job.description = req.body.description || job.description;
    job.salary = req.body.salary || job.salary;
    job.skills = req.body.skills || job.skills;

    await job.save();

    res
      .status(200)
      .json({ success: true, message: "job updated successfully", job });
  } catch (error) {
    console.log(error);
  }
};

export const deleteJob = async (req, res) => {
  try {
    //firstly check it is recruiter or not
    const user = req.user;
    const { jobId } = req.params;

    //role check
    if (user.role !== "RECRUITER") {
      return res.status(403).json({
        success: false,
        message: "Only recruiter can delete a job",
      });
    }

    //FIND compnay BY RECRUITER ID
    const company = await Company.findOne({ recruiterId: user._id });
    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found for this recruiter",
      });
    }

    //check company active or not
    if (company.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Blocked company cannot create jobs",
      });
    }

    //find job valid or not by recruiter Id
    const job = await Job.findOne({
      _id: jobId,
      recruiterId: user._id,
    }).populate("recruiterId", "name email");

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    await job.deleteOne();

    res
      .status(200)
      .json({ success: true, message: "job deleted successfully", job });
  } catch (error) {
    console.log(error);
  }
};

export const viewApplicants = async (req, res) => {
  try {
    const user = req.user;
    const { jobId } = req.params;

    // role check
    if (user.role !== "RECRUITER") {
      return res.status(403).json({
        success: false,
        message: "Only recruiter can view applicants",
      });
    }

    // find company
    const company = await Company.findOne({ recruiterId: user._id });
    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found for this recruiter",
      });
    }

    // company active check
    if (company.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Blocked company cannot view applicants",
      });
    }

    // find job + populate applicants
    const job = await Job.findOne({
      _id: jobId,
      recruiterId: user._id,
    }).populate("applicants.userId", "name email");

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    if (job.applicants.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No applicants for this job yet",
        totalApplicants: 0,
        applicants: [],
      });
    }

    return res.status(200).json({
      success: true,
      message: "Applicants fetched successfully",
      totalApplicants: job.applicants.length,
      applicants: job.applicants,
    });
  } catch (error) {
    console.log("viewApplicants error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

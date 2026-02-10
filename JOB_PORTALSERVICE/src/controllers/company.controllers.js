import Company from "../models/company.models.js";

export const createCompany = async (req, res) => {
  try {
    const { CompanyName, location } = req.body;
    const user = req.user; //yeh me auth se la rha hu isme sare user ka data hai
    if (!CompanyName || !location) {
      return res
        .status(401)
        .json({ success: false, message: "all the fields are required" });
    }

    if (user.role !== "RECRUITER") {
      return res
        .status(403)
        .json({ success: false, message: "only recruiter can create this" });
    }

    //check ownership (one recruiter and one compnay)
    const existingCompany = await Company.findOne({ recruiterId: user._id });

    //check company exist or not
    if (existingCompany) {
      return res.status(400).json({
        success: false,
        message: "only one recuiter can make one company",
      });
    }

    //now create compnay
    const company = await Company.create({
      CompanyName,
      location,
      recruiterId: user._id,
    });

    res.status(201).json({
      success: true,
      message: "company created successfully",
      company,
      user: {
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({ success: false, message: "server error" });
  }
};

export const viewCompany = async (req, res) => {
  try {
    const user = req.user;
    //yeh me sidha user ki id se show kar rha hu kyu ek recruiter only ek he company create kar sakhte hai
    const company = await Company.findOne({ recruiterId: user._id });
    if (!company) {
      return res
        .status(404)
        .json({ success: "false", message: "Company not found" });
    }

    if (company.status === "blocked") {
      return res.status(404).json({
        success: "false",
        message: "Company blocked by admin contact to admin",
      });
    }

    res
      .status(200)
      .json({ success: true, message: "view your company", company });
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({ success: false, message: "server error" });
  }
};

export const updateComapny = async (req, res) => {
  try {
    const user = req.user;
    const company = await Company.findOne({ recruiterId: user._id });
    if (!company) {
      return res
        .status(404)
        .json({ success: "false", message: "Company not found" });
    }

    company.CompanyName = req.body.CompanyName || company.CompanyName;
    company.location = req.body.location || company.location;

    await company.save();
    res
      .status(200)
      .json({ success: true, message: "update your company", company });
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({ success: false, message: "server error" });
  }
};

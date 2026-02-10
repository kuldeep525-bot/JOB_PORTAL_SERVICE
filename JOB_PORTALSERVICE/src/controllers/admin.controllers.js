import Company from "../models/company.models.js";

//COMPANY
export const getAllCompany = async (req, res) => {
  try {
    //get all company
    const companies = await Company.find().populate(
      "recruiterId",
      "name email",
    );

    //active compnay

    const activeCompany = companies.filter((company) => {
      return company.status === "active";
    });

    //blocked
    const blockedCompany = companies.filter((company) => {
      return company.status === "blocked";
    });

    //blocked
    res.status(200).json({
      success: true,
      message: "All  companies",
      totalCompany: companies.length,
      activeCount: activeCompany.length,
      blocedCount: blockedCompany.length,
      activeCompany,
      blockedCompany,
    });
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({ success: false, message: "server error" });
  }
};

export const adminBlock = async (req, res) => {
  try {
    const { id } = req.params;

    //now we find the company by the companyId

    const company = await Company.findById(id);

    if (!company) {
      return res
        .status(404)
        .json({ success: true, message: "company not found" });
    }

    if (company.status === "blocked") {
      return res.status(409).json({
        success: false,
        message: "Company is already blocked",
      });
    }

    company.status = "blocked";
    await company.save();

    res
      .status(200)
      .json({ success: true, message: "Company blocked successfully" });
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({ success: false, message: "server error" });
  }
};

export const adminUnBlock = async (req, res) => {
  try {
    const { id } = req.params;

    //now we find the company by the companyId

    const company = await Company.findById(id);

    if (!company) {
      return res
        .status(404)
        .json({ success: true, message: "company not found" });
    }

    if (company.status === "active") {
      return res.status(409).json({
        success: false,
        message: "Company is  active not blocked",
      });
    }

    company.status = "active";
    await company.save();

    res
      .status(200)
      .json({ success: true, message: "Company blocked successfully" });
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({ success: false, message: "server error" });
  }
};

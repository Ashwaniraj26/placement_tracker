import Company from "../models/Company.js";

// ADD COMPANY
export const addCompany = async (req, res) => {
  try {
    const { companyName, role, status, notes } = req.body;

    const company = await Company.create({
      user: req.user._id,
      companyName,
      role,
      status,
      notes
    });

    res.status(201).json(company);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET MY COMPANIES
export const getCompanies = async (req, res) => {
  try {
    const companies = await Company.find({ user: req.user._id });
    res.json(companies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE COMPANY
export const updateCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    if (company.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const updated = await Company.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE COMPANY
export const deleteCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    if (company.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await company.deleteOne();
    res.json({ message: "Company removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

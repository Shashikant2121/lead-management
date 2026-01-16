import Lead from "../models/Lead.js";

/**
 * GET all leads
 */
export const getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.status(200).json(leads);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch leads" });
  }
};

/**
 * GET lead by ID
 */
export const getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }
    res.status(200).json(lead);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching lead" });
  }
};

/**
 * CREATE lead
 */
export const createLead = async (req, res) => {
  try {
    const { name, email, status } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name & Email required" });
    }

    const newLead = new Lead({
      name,
      email,
      status: status || "New",
    });

    await newLead.save();

    res.status(201).json(newLead);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to add lead" });
  }
};

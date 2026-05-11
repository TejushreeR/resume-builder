import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import Resume from "../models/resume.model.js";

// ✅ START ROUTE
const start = async (req, res) => {
  return res
    .status(200)
    .json(new ApiResponse(200, null, "Welcome to Resume Builder API"));
};

// ✅ CREATE RESUME
const createResume = async (req, res) => {
  const { title, themeColor } = req.body;

  if (!title || !themeColor) {
    return res
      .status(400)
      .json(new ApiError(400, "Title and themeColor are required."));
  }

  try {
    const userId = req.user?._id || null; // ✅ SAFE FIX

    const resume = await Resume.create({
      title,
      themeColor,
      user: userId,
      firstName: "",
      lastName: "",
      email: "",
      summary: "",
      jobTitle: "",
      phone: "",
      address: "",
      experience: [],
      education: [],
      skills: [],
      projects: [],
    });

    return res
      .status(201)
      .json(new ApiResponse(201, { resume }, "Resume created successfully"));
  } catch (error) {
    console.error("Error creating resume:", error);
    return res
      .status(500)
      .json(
        new ApiError(500, "Internal Server Error", [error.message], error.stack)
      );
  }
};

// ✅ GET ALL RESUMES
const getALLResume = async (req, res) => {
  try {
    const userId = req.user?._id || null; // ✅ SAFE FIX

    const resumes = await Resume.find({ user: userId });

    return res
      .status(200)
      .json(new ApiResponse(200, resumes, "Resumes fetched successfully"));
  } catch (error) {
    console.error("Error fetching resumes:", error);
    return res
      .status(500)
      .json(new ApiError(500, "Internal Server Error", [], error.stack));
  }
};

// ✅ GET SINGLE RESUME
const getResume = async (req, res) => {
  try {
    const { id } = req.query;

    if (!id) {
      return res.status(400).json(new ApiError(400, "Resume ID is required."));
    }

    const resume = await Resume.findById(id);

    if (!resume) {
      return res.status(404).json(new ApiError(404, "Resume not found."));
    }

    // Optional auth check
    if (req.user && resume.user?.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json(
          new ApiError(403, "You are not authorized to access this resume.")
        );
    }

    return res
      .status(200)
      .json(new ApiResponse(200, resume, "Resume fetched successfully"));
  } catch (error) {
    console.error("Error fetching resume:", error);
    return res
      .status(500)
      .json(new ApiError(500, "Internal Server Error", [], error.stack));
  }
};

// ✅ UPDATE RESUME
const updateResume = async (req, res) => {
  const id = req.query.id;

  try {
    const updatedResume = await Resume.findByIdAndUpdate(
      id,
      { $set: req.body, $currentDate: { updatedAt: true } },
      { new: true }
    );

    console.log("Updated resume:", updatedResume); // 👈 DEBUG

    if (!updatedResume) {
      return res.status(404).json(
        new ApiResponse(404, null, "Resume not found")
      );
    }

    return res.status(200).json(
      new ApiResponse(200, updatedResume, "Resume updated successfully")
    );
  } catch (error) {
    console.error("Error updating resume:", error);
    return res.status(500).json(
      new ApiError(500, "Internal Server Error", [error.message], error.stack)
    );
  }
};

// ✅ DELETE RESUME
const removeResume = async (req, res) => {
  const id = req.query.id;

  try {
    const userId = req.user?._id || null;

    const resume = await Resume.findOneAndDelete({
      _id: id,
      user: userId,
    });

    if (!resume) {
      return res
        .status(404)
        .json(
          new ApiResponse(
            404,
            null,
            "Resume not found or not authorized"
          )
        );
    }

    return res
      .status(200)
      .json(new ApiResponse(200, null, "Resume deleted successfully"));
  } catch (error) {
    console.error("Error deleting resume:", error);
    return res
      .status(500)
      .json(new ApiResponse(500, null, "Internal Server Error"));
  }
};

export {
  start,
  createResume,
  getALLResume,
  getResume,
  updateResume,
  removeResume,
};
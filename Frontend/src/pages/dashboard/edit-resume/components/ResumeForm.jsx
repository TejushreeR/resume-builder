import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import PersonalDetails from "./form-components/PersonalDetails";
import Summary from "./form-components/Summary";
import Experience from "./form-components/Experience";
import Education from "./form-components/Education";
import Skills from "./form-components/Skills";
import Project from "./form-components/Project";
import { ArrowLeft, ArrowRight, HomeIcon } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ThemeColor from "./ThemeColor";
import { updateThisResume } from "@/Services/resumeAPI";
import html2pdf from "html2pdf.js"; // ✅ NEW

function ResumeForm() {
  const { resume_id } = useParams();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [enanbledNext, setEnabledNext] = useState(true);
  const [enanbledPrev, setEnabledPrev] = useState(true);

  const resumeInfo = useSelector((state) => state.editResume.resumeData);

  // ✅ Navigation logic
  useEffect(() => {
    setEnabledPrev(currentIndex !== 0);
    setEnabledNext(currentIndex !== 5);
  }, [currentIndex]);

  // ✅ SAVE FUNCTION (FIXED)
 const handleSave = async () => {
  try {
    // ✅ Remove unwanted fields
    const {
      _id,
      createdAt,
      updatedAt,
      __v,
      ...cleanData
    } = resumeInfo;

    // ✅ Ensure required fields exist
    const data = {
      title: cleanData.title || "My Resume",
      themeColor: cleanData.themeColor || "#000000",
      ...cleanData,
    };

    console.log("Sending CLEAN data:", data);

    const res = await updateThisResume(resume_id, data);

    console.log("SUCCESS:", res);

    alert("Resume saved successfully ✅");
  } catch (error) {
    console.log("FULL ERROR:", error);
    console.log("ERROR RESPONSE:", error?.response?.data);

    alert(error?.response?.data?.message || "Error saving resume ❌");
  }
};

  // ✅ DOWNLOAD FUNCTION (NEW)
  const handleDownload = () => {
    const element = document.getElementById("resume-preview");

    if (!element) {
      alert("Preview not found ❌");
      return;
    }

    html2pdf()
      .set({
        margin: 0.5,
        filename: "resume.pdf",
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
      })
      .from(element)
      .save();
  };

  return (
    <div>
      {/* 🔝 TOP BAR */}
      <div className="flex justify-between">
        <div className="flex gap-2 items-center">
          <Link to="/dashboard">
            <Button>
              <HomeIcon />
            </Button>
          </Link>

          <ThemeColor resumeInfo={resumeInfo} />
        </div>

        {/* 🔥 ACTION BUTTONS */}
        <div className="flex items-center gap-3">
          {/* ✅ SAVE */}
          <Button onClick={handleSave} className="bg-green-600 text-white">
            Save
          </Button>

          {/* ✅ DOWNLOAD */}
          <Button onClick={handleDownload} className="bg-blue-600 text-white">
            Download
          </Button>

          {/* PREV */}
          {currentIndex > 0 && (
            <Button
              size="sm"
              className="text-sm gap-2"
              disabled={!enanbledPrev}
              onClick={() => setCurrentIndex(currentIndex - 1)}
            >
              <ArrowLeft /> Prev
            </Button>
          )}

          {/* NEXT */}
          {currentIndex < 5 && (
            <Button
              size="sm"
              className="gap-2"
              disabled={!enanbledNext}
              onClick={() => setCurrentIndex(currentIndex + 1)}
            >
              Next <ArrowRight className="text-sm" />
            </Button>
          )}
        </div>
      </div>

      {/* 🧩 FORM STEPS */}
      {currentIndex === 0 && (
        <PersonalDetails
          resumeInfo={resumeInfo}
          enanbledNext={setEnabledNext}
        />
      )}

      {currentIndex === 1 && (
        <Summary
          resumeInfo={resumeInfo}
          enanbledNext={setEnabledNext}
          enanbledPrev={setEnabledPrev}
        />
      )}

      {currentIndex === 2 && (
        <Experience
          resumeInfo={resumeInfo}
          enanbledNext={setEnabledNext}
          enanbledPrev={setEnabledPrev}
        />
      )}

      {currentIndex === 3 && (
        <Project
          resumeInfo={resumeInfo}
          setEnabledNext={setEnabledNext}
          setEnabledPrev={setEnabledPrev}
        />
      )}

      {currentIndex === 4 && (
        <Education
          resumeInfo={resumeInfo}
          enanbledNext={setEnabledNext}
          enabledPrev={setEnabledPrev}
        />
      )}

      {currentIndex === 5 && (
        <Skills
          resumeInfo={resumeInfo}
          enanbledNext={setEnabledNext}
          enanbledPrev={setEnabledNext}
        />
      )}
    </div>
  );
}

export default ResumeForm;
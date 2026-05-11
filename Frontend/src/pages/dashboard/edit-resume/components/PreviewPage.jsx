import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import PersonalDeatailPreview from "./preview-components/PersonalDeatailPreview";
import SummeryPreview from "./preview-components/SummaryPreview";
import ExperiencePreview from "./preview-components/ExperiencePreview";
import EducationalPreview from "./preview-components/EducationalPreview";
import SkillsPreview from "./preview-components/SkillsPreview";
import ProjectPreview from "./preview-components/ProjectPreview";

function PreviewPage() {
  const resumeData = useSelector((state) => state.editResume.resumeData);

  useEffect(() => {
    console.log("PreviewPage rendered ", resumeData);
  }, [resumeData]);

  return (
    // ✅ THIS IS THE IMPORTANT WRAPPER
    <div id="resume-preview">
      <div
        className="shadow-lg h-full p-14 border-t-[20px] bg-white"
        style={{
          borderColor: resumeData?.themeColor || "#000000",
        }}
      >
        <PersonalDeatailPreview resumeInfo={resumeData} />

        <SummeryPreview resumeInfo={resumeData} />

        {resumeData?.experience?.length > 0 && (
          <ExperiencePreview resumeInfo={resumeData} />
        )}

        {resumeData?.projects?.length > 0 && (
          <ProjectPreview resumeInfo={resumeData} />
        )}

        {resumeData?.education?.length > 0 && (
          <EducationalPreview resumeInfo={resumeData} />
        )}

        {resumeData?.skills?.length > 0 && (
          <SkillsPreview resumeInfo={resumeData} />
        )}
      </div>
    </div>
  );
}

export default PreviewPage;
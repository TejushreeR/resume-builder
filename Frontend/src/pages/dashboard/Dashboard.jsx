import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getAllResumeData } from "@/Services/resumeAPI";
import AddResume from "./components/AddResume";
import ResumeCard from "./components/ResumeCard";

function Dashboard() {
  const user = useSelector((state) => state.editUser.userData);
  const [resumeList, setResumeList] = useState([]);

  const fetchAllResumeData = async () => {
    try {
      const resumes = await getAllResumeData();

      console.log("Full API response:", resumes);

      // ✅ Safe handling of API response
      setResumeList(resumes?.data || []);
    } catch (error) {
      console.log("Error from dashboard:", error.message);
      setResumeList([]); // fallback
    }
  };

  useEffect(() => {
    if (user) {
      fetchAllResumeData();
    }
  }, [user]);

  return (
    <div className="p-10 md:px-20 lg:px-32">
      <h2 className="font-bold text-3xl">My Resume</h2>
      <p className="py-3">
        Start creating your AI resume for next job role
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 grid-cols-1 mt-5 gap-4">
        <AddResume />

        {/* ✅ Safe rendering */}
        {resumeList?.length > 0 ? (
          resumeList.map((resume) => (
            <ResumeCard
              key={resume._id}
              resume={resume}
              refreshData={fetchAllResumeData}
            />
          ))
        ) : (
          <p className="text-gray-500">
            No resumes found. Create your first one 🚀
          </p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
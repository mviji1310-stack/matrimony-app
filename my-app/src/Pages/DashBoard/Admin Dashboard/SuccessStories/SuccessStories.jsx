import React, { useEffect, useState } from "react";

import "../../../../Pages/DashBoard/Admin Dashboard/SuccessStories/SuccessStories.css";

const SuccessStories = () => {
  const [successStories, setSuccessStories] = useState([]);


  useEffect(() => {
    const fetchSuccessStories = async () => {
      try {
        const response = await axiosSecure.get("/successReview");
        setSuccessStories(response.data);
      } catch (error) {
        console.error("Error fetching success stories:", error);
      }
    };

    fetchSuccessStories();
  }, []);

  const viewStory = (id) => {
    window.location.href = `/successReview/${id}`;
  };

  return (
    <div className="success-stories-container">
      <h2>Success Stories</h2>

      <div className="overflow-x-auto">
        <table className="success-table">
          <thead>
            <tr>
              <th>Male Biodata ID</th>
              <th>Female Biodata ID</th>
              <th>View Story</th>
            </tr>
          </thead>
          <tbody>
            {successStories.length > 0 ? (
              successStories.map((story) => (
                <tr key={story._id}>
                  <td className="table-text">{story.selfBiodataId || "N/A"}</td>
                  <td className="table-text">{story.partnerBiodataId || "N/A"}</td>
                  <td className="text-center">
                    <button
                      onClick={() => viewStory(story._id)}
                      className="view-story-btn"
                    >
                      View Story
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="empty-row">
                  No success stories available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SuccessStories;

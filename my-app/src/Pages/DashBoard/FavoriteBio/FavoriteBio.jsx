import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import axios from "axios"; // plain axios
import { RiDeleteBin5Line } from "react-icons/ri";
import Swal from "sweetalert2";
import "../../../Pages/DashBoard/FavoriteBio/FavoirteBio.css";

const FavoriteBio = ({ user }) => {
  const [favoriteBio, setFavoriteBio] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch favorite biodata
  const fetchFavoriteBio = async () => {
    try {
      const res = await axios.get(`/favorite?email=${user.email}`);
      setFavoriteBio(res.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.email) {
      fetchFavoriteBio();
    }
  }, [user.email]);

  const removeFromFavorites = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        const res = await axios.delete(`/favorite/${id}`);
        if (res.data.deletedCount > 0) {
          setFavoriteBio((prev) => prev.filter((bio) => bio._id !== id));
          Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success",
          });
        }
      } catch (error) {
        console.error("Error deleting favorite:", error);
      }
    }
  };

  if (loading) {
    return <div className="favorite-container">Loading...</div>;
  }

  return (
    <>
      <Helmet>
        <title>Metro || Favorite BioData</title>
      </Helmet>

      <div className="favorite-container">
        <h2 className="favorite-title">My Favorite Biodata</h2>

        <div className="table-wrapper">
          <table className="favorite-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Biodata ID</th>
                <th>Permanent Address</th>
                <th>Occupation</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {favoriteBio.length > 0 ? (
                favoriteBio.map((bio) => (
                  <tr key={bio._id} className="table-row">
                    <td>{bio.name}</td>
                    <td>{bio.biodataId}</td>
                    <td>{bio.permanentDivision}</td>
                    <td>{bio.occupation}</td>
                    <td className="actions-cell">
                      <button
                        className="delete-btn"
                        onClick={() => removeFromFavorites(bio._id)}
                      >
                        <RiDeleteBin5Line size={20} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-data">
                    No favorite bioData added yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default FavoriteBio;

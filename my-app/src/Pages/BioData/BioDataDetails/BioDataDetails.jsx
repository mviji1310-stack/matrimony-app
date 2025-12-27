// import React, { useEffect } from "react";
// import { Link, useNavigate, useParams } from "react-router-dom";
// import { FaHeart, FaPhoneAlt } from "react-icons/fa";
// import Swal from "sweetalert2";

// import { useDispatch, useSelector } from "react-redux";
// import {
//   getSingleBiodata,
//   fetchSimilarBiodata,
//   addFavorite,
// } from "../../../Slices/BioData";

// import "./BioDataDetails.css";

// const BioDataDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const { singleProfile: data, similar, loading } = useSelector(
//     (state) => state.biodata
//   );

//   // 🔹 Fetch single biodata from Redux
//   useEffect(() => {
//     dispatch(getSingleBiodata(id));
//   }, [dispatch, id]);

//   // 🔹 Fetch similar after data loads
//   useEffect(() => {
//     if (data?.gender) {
//       dispatch(fetchSimilarBiodata(data.gender));
//     }
//   }, [dispatch, data?.gender]);

//   // ⛔ Prevent crash
//   if (loading || !data) return <p>Loading...</p>;

//  const {
//   gender,
//   name,
//   profileImage,
//   dateOfBirth,
//   height,
//   age,
//   occupation,
//   fatherName,
//   motherName,
//   address,
//   phone,
//   email,
//   maritalStatus,
// } = data;


//   const handleAddFavorite = () => {
//     const payload = {
//       person: _id,
//       email: "guest@example.com",
//       name,
//       biodataId,
//       permanentDivision,
//       occupation,
//     };

//     dispatch(addFavorite(payload)).then(() => {
//       Swal.fire({
//         icon: "success",
//         title: `${name} added to favorites`,
//         timer: 1500,
//         showConfirmButton: false,
//       });
//       navigate("/favoriteBio");
//     });
//   };

//   const handleReqContact = () => {
//     navigate("/payment", {
//       state: { name, biodataId, contactEmail, mobileNumber },
//     });
//   };

//   return (
//     <div className="bio-details-container">
//       <div className="bio-card">
//         {/* <img src={profileImage} alt={name} /> */}
//           <img
//   src={profileImage?.[0]?.url}
//   alt={name} className="biodata-image"
// />
//         <h2>BioData ID: {biodataId}</h2>

//         <table>
//           <tbody>
//             <tr><td>Name</td><td>{name}</td></tr>
//             <tr><td>Gender</td><td>{gender}</td></tr>
//             <tr><td>Age</td><td>{age}</td></tr>
//             <tr><td>DOB</td><td>{dateOfBirth}</td></tr>
//             <tr><td>Occupation</td><td>{occupation}</td></tr>
//             <tr><td>Height</td><td>{height}</td></tr>
//             <tr><td>Weight</td><td>{weight}</td></tr>
//             <tr><td>Race</td><td>{race}</td></tr>
//             <tr><td>Father</td><td>{fatherName}</td></tr>
//             <tr><td>Mother</td><td>{motherName}</td></tr>
//             <tr><td>Permanent</td><td>{permanentDivision}</td></tr>
//             <tr><td>Present</td><td>{presentDivision}</td></tr>
//           </tbody>
//         </table>

//         <div className="action-buttons">
//           <button onClick={handleAddFavorite}>
//             <FaHeart /> Add Favorite
//           </button>

//           <button onClick={handleReqContact}>
//             <FaPhoneAlt /> Request Contact
//           </button>
//         </div>
//       </div>

//       {/* SIMILAR */}
//       <div className="similar-biodata-grid">
//         {similar.slice(0, 3).map((b) => (
//           <div key={b._id}>
//             <img src={b.profileImage} alt={b.name} />
//             <h4>{b.name}</h4>
//             <Link to={`/home/biodata/${b._id}`}>View</Link>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BioDataDetails;


import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaHeart, FaPhoneAlt } from "react-icons/fa";
import Swal from "sweetalert2";

import { useDispatch, useSelector } from "react-redux";
import {
  getSingleBiodata,
  fetchSimilarBiodata,
  addFavorite,
} from "../../../Slices/BioData";

import "./BioDataDetails.css";

const BioDataDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { singleProfile: data, similar, loading } = useSelector(
    (state) => state.biodata
  );

  // Fetch single biodata
  useEffect(() => {
    dispatch(getSingleBiodata(id));
  }, [dispatch, id]);

  // Fetch similar after data loads
  useEffect(() => {
    if (data?.gender) {
      dispatch(fetchSimilarBiodata(data.gender));
    }
  }, [dispatch, data?.gender]);

  if (loading || !data) return <p>Loading...</p>;

  const {
    _id,
    gender,
    name,
    profileImage,
    dateOfBirth,
    height,
    weight,
    age,
    occupation,
    fatherName,
    motherName,
    permanentDivision,
    presentDivision,
    phone,
    email,
    maritalStatus,
    race,
  } = data;

  const handleAddFavorite = () => {
    const payload = {
      person: _id,
      email: email || "guest@example.com",
      name,
      biodataId: _id,
      permanentDivision,
      occupation,
    };

    dispatch(addFavorite(payload)).then(() => {
      Swal.fire({
        icon: "success",
        title: `${name} added to favorites`,
        timer: 1500,
        showConfirmButton: false,
      });
      navigate("/dashboard/favoriteBio");
    });
  };

  const handleReqContact = () => {
    navigate("/dashboard/payment", {
      state: { name, biodataId: _id, contactEmail: email, mobileNumber: phone },
    });
  };

  return (
    <div className="bio-details-container">
      <div className="bio-card">
        <img
          src={profileImage?.[0]?.url || "/default-profile.png"}
          alt={name}
          className="biodata-image"
        />
        <h2>BioData ID: {_id}</h2>

        <table>
          <tbody>
            <tr><td>Name</td><td>{name}</td></tr>
            <tr><td>Gender</td><td>{gender}</td></tr>
            <tr><td>Age</td><td>{age}</td></tr>
            <tr><td>DOB</td><td>{dateOfBirth}</td></tr>
            <tr><td>Occupation</td><td>{occupation}</td></tr>
            <tr><td>Height</td><td>{height}</td></tr>
            <tr><td>Weight</td><td>{weight}</td></tr>
            <tr><td>Race</td><td>{race}</td></tr>
            <tr><td>Father</td><td>{fatherName}</td></tr>
            <tr><td>Mother</td><td>{motherName}</td></tr>
            <tr><td>Permanent</td><td>{permanentDivision}</td></tr>
            <tr><td>Present</td><td>{presentDivision}</td></tr>
            <tr><td>Email</td><td>{email}</td></tr>
            <tr><td>Phone</td><td>{phone}</td></tr>
            <tr><td>Marital Status</td><td>{maritalStatus}</td></tr>
          </tbody>
        </table>

        <div className="action-buttons">
          <button onClick={handleAddFavorite}>
            <FaHeart /> Add Favorite
          </button>

          <button onClick={handleReqContact}>
            <FaPhoneAlt /> Request Contact
          </button>
        </div>
      </div>

      {/* SIMILAR */}
      <div className="similar-biodata-grid">
        {similar?.slice(0, 3).map((b) => (
          <div key={b._id} className="similar-card">
            <img
              src={b.profileImage?.[0]?.url || "/default-profile.png"}
              alt={b.name}
            />
            <h4>{b.name}</h4>
            <Link to={`/home/biodata/${b._id}`}>View</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BioDataDetails;

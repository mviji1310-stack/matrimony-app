import React, { useState, useEffect } from "react";
import { TextInput, Label, Button, Select } from "flowbite-react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import './EditBioData.css';

const EditBioData = ({ biodataId, userEmail }) => {
  const navigate = useNavigate();
  const [biodata, setBiodata] = useState({
    biodataId: "",
    gender: "",
    name: "",
    profileImage: "",
    dateOfBirth: "",
    height: "",
    weight: "",
    age: "",
    occupation: "",
    race: "",
    fatherName: "",
    motherName: "",
    permanentDivision: "",
    presentDivision: "",
    expectedPartnerAge: "",
    expectedPartnerHeight: "",
    expectedPartnerWeight: "",
    email: userEmail || "",
    contactEmail: "",
    mobileNumber: "",
  });

  // Fetch biodata if editing existing one
  useEffect(() => {
    if (biodataId) {
      fetch(`https://b10-a12-metro-server.vercel.app/bioData/${biodataId}`)
        .then((res) => res.json())
        .then((data) => setBiodata(data))
        .catch((err) => console.error(err));
    }
  }, [biodataId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBiodata({ ...biodata, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = Object.fromEntries(new FormData(e.target).entries());

    const updatedBiodata = {
      ...biodata,
      ...formData,
      weight: parseInt(formData.weight) || 0,
      age: parseInt(formData.age) || 0,
      expectedPartnerAge: parseInt(formData.expectedPartnerAge) || 0,
      expectedPartnerWeight: parseInt(formData.expectedPartnerWeight) || 0,
    };

    fetch("https://b10-a12-metro-server.vercel.app/bioData", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedBiodata),
    })
      .then((res) => res.json())
      .then((data) => {
        if (
          data.insertedId ||
          data.message === "Biodata created successfully" ||
          data.message === "Biodata updated successfully"
        ) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your BioData has been saved successfully!",
            showConfirmButton: false,
            timer: 1500,
          });
          navigate("/dashboard/viewBio");
        }
      })
      .catch((err) => console.error(err));
  };

  return (
    <>
      <Helmet>
        <title>Metro || Edit BioData </title>
      </Helmet>

      <div className="edit-biodata-container">
        <h2 className="edit-biodata-title">Build Your Matrimonial Profile</h2>

        <form onSubmit={handleSubmit} className="edit-biodata-form">
          {/* Name */}
          <div className="form-group">
            <Label htmlFor="name" value="Name" />
            <TextInput
              id="name"
              name="name"
              value={biodata.name}
              onChange={handleChange}
              required
              type="text"
              placeholder="Enter your name"
            />
          </div>

          {/* Gender */}
          <div className="form-group">
            <Label htmlFor="gender" value="Gender" />
            <Select
              id="gender"
              name="gender"
              value={biodata.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </Select>
          </div>

          {/* Profile Image */}
          <div className="form-group">
            <Label htmlFor="profileImage" value="Profile Image URL" />
            <TextInput
              id="profileImage"
              name="profileImage"
              value={biodata.profileImage}
              onChange={handleChange}
              required
              type="text"
              placeholder="Enter profile image URL"
            />
          </div>

          {/* Date of Birth */}
          <div className="form-group">
            <Label htmlFor="dateOfBirth" value="Date of Birth" />
            <TextInput
              id="dateOfBirth"
              name="dateOfBirth"
              type="date"
              value={biodata.dateOfBirth}
              onChange={handleChange}
              required
            />
          </div>

          {/* Age */}
          <div className="form-group">
            <Label htmlFor="age" value="Your Age" />
            <TextInput
              id="age"
              name="age"
              value={biodata.age}
              onChange={handleChange}
              type="number"
              placeholder="Enter your age"
            />
          </div>

          {/* Height */}
          <div className="form-group">
            <Label htmlFor="height" value="Height" />
            <Select
              id="height"
              name="height"
              value={biodata.height}
              onChange={handleChange}
              required
            >
              <option value="">Select Height</option>
              <option value="150cm">150 cm</option>
              <option value="160cm">160 cm</option>
              <option value="170cm">170 cm</option>
              <option value="180cm">180 cm</option>
            </Select>
          </div>

          {/* Weight */}
          <div className="form-group">
            <Label htmlFor="weight" value="Weight" />
            <Select
              id="weight"
              name="weight"
              value={biodata.weight}
              onChange={handleChange}
              required
            >
              <option value="">Select Weight</option>
              <option value="50kg">50 kg</option>
              <option value="60kg">60 kg</option>
              <option value="70kg">70 kg</option>
              <option value="80kg">80 kg</option>
            </Select>
          </div>

          {/* Occupation */}
          <div className="form-group">
            <Label htmlFor="occupation" value="Occupation" />
            <Select
              id="occupation"
              name="occupation"
              value={biodata.occupation}
              onChange={handleChange}
              required
            >
              <option value="">Select Occupation</option>
              <option value="Student">Student</option>
              <option value="Engineer">Engineer</option>
              <option value="Teacher">Teacher</option>
              <option value="Doctor">Doctor</option>
            </Select>
          </div>

          {/* Email */}
          <div className="form-group">
            <Label htmlFor="email" value="Email" />
            <TextInput
              id="email"
              name="email"
              value={biodata.email}
              onChange={handleChange}
              required
              type="email"
              placeholder="Enter your email"
              readOnly
            />
          </div>

          {/* Contact Email */}
          <div className="form-group">
            <Label htmlFor="contactEmail" value="Contact Email" />
            <TextInput
              id="contactEmail"
              name="contactEmail"
              value={biodata.contactEmail}
              onChange={handleChange}
              required
              type="email"
              placeholder="Enter your contact email"
            />
          </div>

          {/* Mobile Number */}
          <div className="form-group full-width">
            <Label htmlFor="mobileNumber" value="Mobile Number" />
            <TextInput
              id="mobileNumber"
              name="mobileNumber"
              value={biodata.mobileNumber}
              onChange={handleChange}
              required
              type="text"
              placeholder="Enter your mobile number"
            />
          </div>

          {/* Submit Button */}
          <div className="form-group full-width">
            <Button type="submit" color="pink" className="w-full">
              Save & Publish Now
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};

export default EditBioData;

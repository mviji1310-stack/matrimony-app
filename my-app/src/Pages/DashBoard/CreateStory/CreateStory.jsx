import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { TextInput, Textarea, Button, Label, FileInput } from "flowbite-react";
import { Helmet } from "react-helmet-async";
import { GoChecklist } from "react-icons/go";
import Swal from "sweetalert2";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import SectionTitle from "../../../Components/SectionTitle";
import './CreateStory.css';

const CreateStory = () => {
  const { register, handleSubmit, reset } = useForm();
  const [loading, setLoading] = useState(false);
  const [marriageDate, setMarriageDate] = useState(null);

  const onSubmit = async (data) => {
    if (!data.image[0]) {
      toast.error("Please upload a couple image.");
      return;
    }

    setLoading(true);

    try {
      const imageData = new FormData();
      imageData.append("file", data.image[0]);
      imageData.append(
        "upload_preset",
        import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
      );
      imageData.append(
        "cloud_name",
        import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
      );

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${
          import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
        }/image/upload`,
        { method: "POST", body: imageData }
      );
      if (!res.ok) {
        const error = await res.text();
        console.error("Error uploading image:", error);
        throw new Error("Image upload failed! " + error);
      }

      const uploadRes = await res.json();
      if (!uploadRes || !uploadRes.url) {
        console.error("Upload response:", uploadRes);
        throw new Error("Image upload failed!");
      }

      const createStory = {
        selfBiodataId: parseInt(data.selfBiodataId, 10),
        partnerBiodataId: parseInt(data.partnerBiodataId, 10),
        brideName: data.brideName,
        groomName: data.groomName,
        reviewStar: parseInt(data.reviewStar, 10),
        marriageDate: marriageDate
          ? marriageDate.toISOString().split("T")[0]
          : null,
        successStory: data.successStory,
        image: uploadRes.url,
      };

      const response = await fetch("https://b10-a12-metro-server.vercel.app/successReview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(createStory),
      });

      const result = await response.json();

      if (result?.insertedId) {
        reset();
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Your story has been submitted successfully!",
          showConfirmButton: false,
          timer: 1500,
        });
      } else {
        throw new Error("Story submission failed!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Metro || Create Success Story</title>
      </Helmet>
      <div className="story-container">
        <SectionTitle heading="Got Married" subHeading="Create Success Story" />
        <form onSubmit={handleSubmit(onSubmit)} className="story-form">
          {/* Biodata Fields */}
          <div className="story-grid">
            <div>
              <Label value="Your Biodata ID" />
              <TextInput
                name="selfBiodataId"
                placeholder="Enter Your Biodata ID"
                {...register("selfBiodataId", { required: true })}
                className="story-input"
                required
              />
            </div>
            <div>
              <Label value="Partner's Biodata ID" />
              <TextInput
                name="partnerBiodataId"
                placeholder="Enter Partner's Biodata ID"
                {...register("partnerBiodataId", { required: true })}
                className="story-input"
                required
              />
            </div>
          </div>

          {/* Name Fields */}
          <div className="story-grid">
            <div>
              <Label htmlFor="brideName" value="Bride Name" />
              <TextInput
                id="brideName"
                name="brideName"
                placeholder="Enter Your Name"
                {...register("brideName", { required: true })}
                className="story-input"
                required
              />
            </div>
            <div>
              <Label htmlFor="groomName" value="Groom Name" />
              <TextInput
                id="groomName"
                name="groomName"
                placeholder="Enter Partner's Name"
                {...register("groomName", { required: true })}
                className="story-input"
                required
              />
            </div>
          </div>

          {/* Review Star & Date */}
          <div className="story-grid">
            <div>
              <Label value="Give Review Star (1-5)" />
              <TextInput
                type="number"
                name="reviewStar"
                placeholder="Rate from 1-5"
                min="1"
                max="5"
                {...register("reviewStar", { required: true })}
                className="story-input"
                required
              />
            </div>
            <div>
              <Label htmlFor="marriageDate" value="Marriage Date" />
              <DatePicker
                id="marriageDate"
                selected={marriageDate}
                onChange={(date) => setMarriageDate(date)}
                dateFormat="yyyy-MM-dd"
                className="story-input story-datepicker"
                required
              />
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <Label value="Upload Couple Image" />
            <FileInput
              id="file-upload"
              accept="image/*"
              {...register("image", { required: true })}
              className="story-file"
              required
            />
          </div>

          {/* Success Story */}
          <div>
            <Label value="Share Your Experience" />
            <Textarea
              name="successStory"
              placeholder="Tell us about your journey..."
              {...register("successStory", { required: true })}
              className="story-textarea"
              required
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="story-submit"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Story"}{" "}
            <GoChecklist className="submit-icon" />
          </Button>
        </form>
      </div>
    </>
  );
};

export default CreateStory;

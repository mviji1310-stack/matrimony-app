import { Helmet } from "react-helmet-async";
import Cover from "../../../Components/Shared/Cover/Cover.jsx";
import coverImg from "../../../assets/Cover/cover1.jpg";
import { Button, Sidebar } from "flowbite-react";
import BioDataCard from "../BioData/BioDataCard";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllBiodata, filterBiodata } from "../../../Slices/BioData.js";
import "./BioData.css";

const BioData = () => {
  const dispatch = useDispatch();

  // ✅ FIXED SELECTOR
  const { profiles, loading } = useSelector((state) => state.biodata);

  const [minAge, setMinAge] = useState("");
  const [maxAge, setMaxAge] = useState("");
  const [gender, setGender] = useState("");
  const [division, setDivision] = useState("");

  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // FETCH BACKEND PROFILES
  useEffect(() => {
    dispatch(getAllBiodata());
  }, [dispatch]);

  const handleFilter = (e) => {
    e.preventDefault();
    dispatch(filterBiodata({ minAge, maxAge, gender, division }));
    setCurrentPage(0);
  };

  // ✅ SAFE ARRAY
  const safeBioData = Array.isArray(profiles) ? profiles : [];

  const numberOfPages = Math.ceil(safeBioData.length / itemsPerPage);
  const pages = [...Array(numberOfPages).keys()];

  return (
    <div>
      <Helmet>
        <title>Metro || Bio Data</title>
      </Helmet>

      <Cover img={coverImg} title="Your Bio-Data, Your Identity" />

      <div className="bio-container bio-container-lg">
        {/* SIDEBAR */}
        <Sidebar className="bio-sidebar">
          <h2>Filters</h2>

          <form onSubmit={handleFilter}>
            <div className="bio-flex">
              <input type="number" placeholder="Min Age" onChange={(e) => setMinAge(e.target.value)} />
              <input type="number" placeholder="Max Age" onChange={(e) => setMaxAge(e.target.value)} />
            </div>

            <select onChange={(e) => setGender(e.target.value)}>
              <option value="">Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>

            <select onChange={(e) => setDivision(e.target.value)}>
              <option value="">Division</option>
              <option value="Dhaka">Dhaka</option>
              <option value="Chattagram">Chattagram</option>
              <option value="Rangpur">Rangpur</option>
              <option value="Barisal">Barisal</option>
              <option value="Khulna">Khulna</option>
              <option value="Mymensingh">Mymensingh</option>
              <option value="Sylhet">Sylhet</option>
            </select>

            <button type="submit" className="bio-filter-btn">Find</button>
          </form>
        </Sidebar>

        {/* MAIN */}
        <div className="bio-main">
          <h1>All Bio Datas</h1>

          {loading && <p>Loading...</p>}

          <div className="bio-grid">
            {safeBioData
              .slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage)
              .map((data) => (
                <BioDataCard key={data._id} data={data} />
              ))}
          </div>
        </div>
      </div>

      {/* PAGINATION */}
      <div className="bio-pagination">
        <Button onClick={() => setCurrentPage(p => Math.max(p - 1, 0))}>Prev</Button>

        {pages.map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={currentPage === page ? "active" : ""}
          >
            {page + 1}
          </button>
        ))}

        <Button onClick={() => setCurrentPage(p => Math.min(p + 1, pages.length - 1))}>Next</Button>
      </div>
    </div>
  );
};

export default BioData;

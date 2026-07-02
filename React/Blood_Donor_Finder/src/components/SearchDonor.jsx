import { useState } from "react";

function SearchDonor({ onSearch }) {

  const [blood, setBlood] = useState("");
  const [city, setCity] = useState("");

  const handleSearch = () => {
    onSearch(blood, city);
  };

  return (
    <div className="container mt-5">

      <h3 className="section-title">
        Search Donors
      </h3>

      <div className="card custom-card p-4">

        <div className="row g-3">

          <div className="col-md-5">

            <select
              className="form-select"
              onChange={(e) => setBlood(e.target.value)}
            >

              <option value="">
                Search by Blood Group
              </option>

              <option>A+</option>
              <option>B+</option>
              <option>AB+</option>
              <option>O+</option>
              <option>A-</option>
              <option>B-</option>
              <option>AB-</option>
              <option>O-</option>

            </select>

          </div>

          <div className="col-md-5">

            <input
              className="form-control"
              placeholder="Search by City"
              onChange={(e) => setCity(e.target.value)}
            />

          </div>

          <div className="col-md-2">

            <button
              className="btn btn-danger w-100"
              onClick={handleSearch}
            >
              Search
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default SearchDonor;
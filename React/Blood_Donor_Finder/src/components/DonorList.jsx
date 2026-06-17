import { useEffect, useState } from "react";
import api from "../api";
import { useLocation, useNavigate } from "react-router-dom";


function DonorList({ filters }) {
  const [donors, setDonors] = useState([]);
  const [allDonors, setAllDonors] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedDonor, setSelectedDonor] = useState(null);

  console.log("Location State:", location.state); 

  useEffect(() => {
    loadDonors();
  }, []);

 useEffect(() => {
  const bloodGroup = location.state?.bloodGroup;

  if (bloodGroup) {
    setDonors(
      allDonors.filter(
        (d) => d.blood_group === bloodGroup
      )
    );
  } else {
    setDonors(allDonors);
  }
}, [allDonors, location.state]);

  const loadDonors = async () => {
    try {
      const res = await api.get("donors/");

      console.log("Donors from API:", res.data);

      setAllDonors(res.data);
      setDonors(res.data);
    } catch (error) {
      console.log("Error loading donors:", error);
    }
  };

  return (
    <div id="donors" className="container mt-5">
      <h3 className="section-title">
        Available Donors
      </h3>

      <div className="row">
        {donors.length > 0 ? (
          donors.map((donor) => (
            <div
              className="col-md-3 mb-4"
              key={donor.id}
            >
              <div className="card donor-card custom-card p-3 text-center">

                <img
                  src={
                    donor.gender === "Female"
                      ? "https://cdn-icons-png.flaticon.com/512/6997/6997662.png"
                      : "https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
                  }
                  width="90"
                  className="mx-auto"
                  alt="Donor"
                />

                <div className="mt-3">
                  <span className="badge bg-danger">
                    {donor.blood_group}
                  </span>
                </div>

                <h5 className="mt-3">{donor.name}</h5>

                <p>{donor.city}</p>

                <p>{donor.phone}</p>

                <p>{donor.age} Years</p>

                <span className="badge bg-success">
                  Available
                </span>

                <button
                  className="btn btn-danger mt-3"
                  onClick={() => setSelectedDonor(donor)}
                >
                  Contact Donor
                </button>

              </div>
            </div>
          ))
        ) : (
          <div className="col-12">
            <div className="text-center mt-5">
              <img
                src="https://cdn-icons-png.flaticon.com/512/6134/6134065.png"
                alt="No donors"
                width="120"
              />

              <h4 className="mt-3 text-danger">
                No Donors Available
              </h4>

              <p className="text-muted">
                Sorry, no donors were found for the selected blood group or location.
                Please modify your search criteria and try again.
              </p>
            </div>
          </div>
        )}
      </div>  
      {selectedDonor && (
  <div
    className="modal fade show"
    style={{
      display: "block",
      backgroundColor: "rgba(0,0,0,0.5)",
    }}
  >
    <div className="modal-dialog modal-lg">
      <div className="modal-content">

        <div className="modal-header">
          <h4 className="modal-title">
            Donor Details
          </h4>

          <button
            className="btn-close"
            onClick={() => setSelectedDonor(null)}
          ></button>
        </div>

        <div className="modal-body text-center">

          <img
            src={
              selectedDonor.gender === "Female"
                ? "https://cdn-icons-png.flaticon.com/512/6997/6997662.png"
                : "https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
            }
            width="120"
            alt="Donor"
          />

          <h3 className="mt-3">
            {selectedDonor.name}
          </h3>

          <hr />

          <p>
            <strong>Blood Group:</strong>{" "}
            {selectedDonor.blood_group}
          </p>

          <p>
            <strong>Gender:</strong>{" "}
            {selectedDonor.gender}
          </p>

          <p>
            <strong>Age:</strong>{" "}
            {selectedDonor.age} Years
          </p>

          <p>
            <strong>City:</strong>{" "}
            {selectedDonor.city}
          </p>

          <p>
            <strong>Phone:</strong>{" "}
            {selectedDonor.phone}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {selectedDonor.email}
          </p>

          <span className="badge bg-success fs-6">
            Available for Donation
          </span>

        </div>

        <div className="modal-footer">

          <a
            href={`tel:${selectedDonor.phone}`}
            className="btn btn-success"
          >
            Call Donor
          </a>

          <button
            className="btn btn-secondary"
            onClick={() => setSelectedDonor(null)}
          >
            Close
          </button>

        </div>

      </div>
    </div>
  </div>
)}
    </div>
  );
}

export default DonorList;
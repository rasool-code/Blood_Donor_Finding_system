import { useEffect, useState } from "react";
import api from "../api";

function DonorList({ filters }) {

  const [donors, setDonors] = useState([]);
  const [allDonors, setAllDonors] = useState([]);

  useEffect(() => {
    loadDonors();
  }, []);

  useEffect(() => {

    let filtered = allDonors;

    if (filters.blood) {
      filtered = filtered.filter(
        d => d.blood_group === filters.blood
      );
    }

    if (filters.city) {
      filtered = filtered.filter(
        d =>
          d.city.toLowerCase().includes(
            filters.city.toLowerCase()
          )
      );
    }

    setDonors(filtered);

  }, [filters, allDonors]);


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

        {donors.map((donor) => (

          <div
            className="col-md-3 mb-4"
            key={donor.id}
          >

            <div className="card donor-card custom-card p-3 text-center">

              <img
                src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
                width="90"
                className="mx-auto"
              />

              <div className="mt-3">

                <span className="badge bg-danger">
                  {donor.blood_group}
                </span>

              </div>

              <h5 className="mt-3">
                {donor.name}
              </h5>

              <p>{donor.city}</p>

              <p>{donor.phone}</p>

              <p>{donor.age} Years</p>

              <span className="badge bg-success">
                Available
              </span>

              <button className="btn btn-danger mt-3">
                Contact Donor
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default DonorList;
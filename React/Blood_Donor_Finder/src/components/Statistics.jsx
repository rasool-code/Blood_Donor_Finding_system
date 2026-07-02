import { useEffect, useState } from "react";
import api from "../api";

function Statistics() {

  const [stats, setStats] = useState({
    total_donors: 0,
    active_donors: 0,
    blood_requests: 0,
    hospitals: 42
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {

    try {
      const donors = await api.get("donors/");
      const requests = await api.get("requests/");

      setStats({
        total_donors: donors.data.length,
        active_donors: donors.data.length,
        blood_requests: requests.data.length,
        hospitals: 42
      });

    } catch (err) {
      console.log(err);
    }
  };

  return (

    <div className="container mt-5">

      <h3 className="section-title">
        Donor Statistics
      </h3>

      <div className="row">

        <div className="col-md-3">

          <div className="card custom-card text-center p-4">

            <h1 className="text-danger">
              {stats.total_donors}
            </h1>

            <h6>Total Donors</h6>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card custom-card text-center p-4">

            <h1 className="text-success">
              {stats.active_donors}
            </h1>

            <h6>Active Donors</h6>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card custom-card text-center p-4">

            <h1 className="text-primary">
              {stats.hospitals}
            </h1>

            <h6>Hospitals</h6>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card custom-card text-center p-4">

            <h1 className="text-warning">
              {stats.blood_requests}
            </h1>

            <h6>Blood Requests</h6>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Statistics;
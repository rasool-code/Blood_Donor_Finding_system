import { useEffect, useState } from "react";
import api from "../api";

function RequestList() {

  const [requests, setRequests] = useState([]);

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      const res = await api.get("requests/");
      setRequests(res.data);
    } catch (error) {
      console.log("Error loading requests:", error);
    }
  };

  return (
    <div className="container mt-5 request-section">

      <h3 className="request-title">
        Blood Requests
      </h3>

      <div className="row">

        {requests.length === 0 ? (
          <h5 className="text-center">
            No Blood Requests Available
          </h5>
        ) : (
          requests.map((req) => (

            <div
              className="col-md-4 mb-4"
              key={req.id}
            >

              <div className="request-card">

                <div className="request-header">
                  <h5>{req.patient_name}</h5>
                </div>

                <div className="request-body">

                  <span className="blood-badge">
                    {req.blood_group}
                  </span>

                  <div className="request-info">
                    <strong>Units:</strong> {req.units_required}
                  </div>

                  <div className="request-info">
                    <strong>Phone:</strong> {req.phone}
                  </div>

                  <div className="request-info">
                    <strong>Hospital:</strong> {req.hospital}
                  </div>

                  <span className="emergency-tag">
                    Emergency Request
                  </span>

                </div>

              </div>

            </div>

          ))
        )}

      </div>

    </div>
  );
}

export default RequestList;
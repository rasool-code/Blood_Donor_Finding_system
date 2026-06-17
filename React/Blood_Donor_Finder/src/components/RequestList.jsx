import { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

function RequestList() {
  
  const navigate = useNavigate();
  const [selectedRequest, setSelectedRequest] = useState(null);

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
                    Blood Group {req.blood_group}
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
                  <div className="d-grid gap-2 mt-3">

                    <button
                      className="btn btn-danger"
                      onClick={() =>
                        navigate("/Donor-list", {
                          state: {
                            bloodGroup: req.blood_group,
                          },
                        })
                      }
                    >
                      Find Matching Donors
                    </button>

                    <button
                      className="btn btn-outline-success"
                      onClick={() => setSelectedRequest(req)}
                    >
                      Contact Patient
                    </button>

                  </div>

                </div>

              </div>

            </div>

          ))
        )}

      </div>
      {selectedRequest && (
  <div
    className="modal fade show"
    style={{
      display: "block",
      backgroundColor: "rgba(0,0,0,0.5)",
    }}
  >
    <div className="modal-dialog modal-lg">
      <div className="modal-content">

        <div className="modal-header bg-danger text-white">
          <h4 className="modal-title">
            Patient Details
          </h4>

          <button
            type="button"
            className="btn-close btn-close-white"
            onClick={() => setSelectedRequest(null)}
          ></button>
        </div>

        <div className="modal-body text-center">

          <img
            src="https://cdn-icons-png.flaticon.com/512/387/387561.png"
            alt="Patient"
            width="120"
          />

          <h3 className="mt-3">
            {selectedRequest.patient_name}
          </h3>

          <hr />

          <p>
            <strong>Blood Group:</strong>{" "}
            {selectedRequest.blood_group}
          </p>

          <p>
            <strong>Units Required:</strong>{" "}
            {selectedRequest.units_required}
          </p>

          <p>
            <strong>Hospital:</strong>{" "}
            {selectedRequest.hospital}
          </p>

          <p>
            <strong>Phone:</strong>{" "}
            {selectedRequest.phone}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            <span className="badge bg-danger">
              Emergency Request
            </span>
          </p>

          <p>
            <strong>Availability:</strong>{" "}
            Waiting for Donor Response
          </p>

        </div>

        <div className="modal-footer">

          <a
            href={`tel:${selectedRequest.phone}`}
            className="btn btn-success"
          >
            Call Patient
          </a>

          <button
            className="btn btn-secondary"
            onClick={() => setSelectedRequest(null)}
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

export default RequestList;
import { useState } from "react";
import api from "../api";

function RequestBlood() {

  const [form, setForm] = useState({
    patient_name: "",
    blood_group: "",
    units_required: "",
    phone: "",
    hospital: ""
  });

  const submitRequest = async (e) => {

    e.preventDefault();

    await api.post("requests/", form);

    alert("Blood Request Submitted");

    setForm({
      patient_name: "",
      blood_group: "",
      units_required: "",
      phone: "",
      hospital: ""
    });
  };

  return (

    <div id="requests" className="container mt-5">

      <h3 className="section-title">
        Emergency Blood Request
      </h3>

      <div className="card custom-card p-4">

        <form onSubmit={submitRequest}>

          <div className="row g-3">

            <div className="col-md-4">
              <input
                className="form-control"
                placeholder="Patient Name"
                value={form.patient_name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    patient_name: e.target.value
                  })
                }
              />
            </div>

            <div className="col-md-2">
              <select
                className="form-select"
                onChange={(e) =>
                  setForm({
                    ...form,
                    blood_group: e.target.value
                  })
                }
              >
                <option>Blood Group</option>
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

            <div className="col-md-2">
              <input
                type="number"
                className="form-control"
                placeholder="Units"
                onChange={(e) =>
                  setForm({
                    ...form,
                    units_required: e.target.value
                  })
                }
              />
            </div>

            <div className="col-md-2">
              <input
                className="form-control"
                placeholder="Phone"
                onChange={(e) =>
                  setForm({
                    ...form,
                    phone: e.target.value
                  })
                }
              />
            </div>

            <div className="col-md-12">
              <input
                className="form-control"
                placeholder="Hospital Name"
                onChange={(e) =>
                  setForm({
                    ...form,
                    hospital: e.target.value
                  })
                }
              />
            </div>

            <div className="col-md-12">
              <button className="btn btn-danger">
                Submit Request
              </button>
            </div>

          </div>

        </form>

      </div>

    </div>
  );
}

export default RequestBlood;
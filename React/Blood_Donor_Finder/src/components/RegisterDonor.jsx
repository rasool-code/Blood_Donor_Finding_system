import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function RegisterDonor() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    blood_group: "",
    city: "",
    age: "",
    gender: "",
    last_donation_date: "",
  });

  const submitDonor = async (e) => {
    e.preventDefault();

    // Email Validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email)) {
      alert("Please enter a valid email address");
      return;
    }

    // Phone Validation
    if (form.phone.length !== 10) {
      alert("Mobile number must contain exactly 10 digits");
      return;
    }

    // Age Validation
    if (Number(form.age) < 18 || Number(form.age) > 65) {
      alert("Donor age must be between 18 and 65 years");
      return;
    }

    // Donation Interval Validation
    if (form.last_donation_date) {
      const today = new Date();
      const lastDonation = new Date(form.last_donation_date);

      const diffTime = today - lastDonation;
      const diffDays = diffTime / (1000 * 60 * 60 * 24);

      if (form.gender === "Male" && diffDays < 90) {
        alert("Male donors can donate only once every 3 months");
        return;
      }

      if (form.gender === "Female" && diffDays < 120) {
        alert("Female donors can donate only once every 4 months");
        return;
      }
    }

    try {
      await api.post("donors/", form);

      alert(
        "Donor Registered Successfully!\nA confirmation email has been sent."
      );

      setForm({
        name: "",
        email: "",
        phone: "",
        blood_group: "",
        city: "",
        age: "",
        gender: "",
        last_donation_date: "",
      });

      navigate("/");
    } catch (error) {
      console.log(error.response?.data);
      alert("Failed to register donor");
    }
  };

  return (
    <div className="container mt-5">
      <h3 className="section-title">Register as Donor</h3>

      <div className="card custom-card p-4">
        <form onSubmit={submitDonor}>
          <div className="row g-3">

            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Full Name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                required
              />
            </div>

            <div className="col-md-4">
              <input
                type="email"
                className="form-control"
                placeholder="Email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                required
              />
            </div>

            <div className="col-md-4">
              <input
                type="tel"
                className="form-control"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");

                  if (value.length <= 10) {
                    setForm({
                      ...form,
                      phone: value,
                    });
                  }
                }}
                required
              />
            </div>

            <div className="col-md-3">
              <select
                className="form-select"
                value={form.blood_group}
                onChange={(e) =>
                  setForm({
                    ...form,
                    blood_group: e.target.value,
                  })
                }
                required
              >
                <option value="">Select Blood Group</option>
                <option value="A+">A+</option>
                <option value="B+">B+</option>
                <option value="AB+">AB+</option>
                <option value="O+">O+</option>
                <option value="A-">A-</option>
                <option value="B-">B-</option>
                <option value="AB-">AB-</option>
                <option value="O-">O-</option>
              </select>
            </div>

            <div className="col-md-3">
              <input
                type="text"
                className="form-control"
                placeholder="City"
                value={form.city}
                onChange={(e) =>
                  setForm({ ...form, city: e.target.value })
                }
                required
              />
            </div>

            <div className="col-md-3">
              <input
                type="number"
                className="form-control"
                placeholder="Age"
                value={form.age}
                onChange={(e) =>
                  setForm({ ...form, age: e.target.value })
                }
                required
              />
            </div>

            <div className="col-md-3">
              <select
                className="form-select"
                value={form.gender}
                onChange={(e) =>
                  setForm({ ...form, gender: e.target.value })
                }
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div className="col-md-6">
              <input
                type="date"
                className="form-control"
                value={form.last_donation_date}
                onChange={(e) =>
                  setForm({
                    ...form,
                    last_donation_date: e.target.value,
                  })
                }
              />
            </div>

            <div className="col-md-6">
              <button
                type="submit"
                className="btn btn-danger w-100"
              >
                Register Donor
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}

export default RegisterDonor;
import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import api from "../api";

function BloodChart() {
  const chartRef = useRef(null);

  useEffect(() => {
  const loadChart = async () => {
    try {
      const res = await api.get("donors/");
      const donors = res.data;

      const bloodCounts = {
        "O+": 0,
        "A+": 0,
        "B+": 0,
        "AB+": 0,
        "O-": 0,
        "A-": 0,
        "B-": 0,
        "AB-": 0,
      };

      donors.forEach((donor) => {
        if (bloodCounts.hasOwnProperty(donor.blood_group)) {
          bloodCounts[donor.blood_group]++;
        }
      });

      const ctx = chartRef.current;

      if (!ctx) return;

      const chart = new Chart(ctx, {
        type: "doughnut",
        data: {
          labels: Object.keys(bloodCounts),
          datasets: [
            {
              data: Object.values(bloodCounts),
              backgroundColor: [
                "#d50000",
                "#ff5a5a",
                "#f78b00",
                "#7c3aed",
                "#0098ff",
                "#20c997",
                "#ffc107",
                "#6c757d",
              ],
              borderWidth: 0,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "bottom",
              labels: {
                color: "#4b4455",
                boxWidth: 12,
                padding: 16,
              },
            },
          },
        },
      });

      return () => chart.destroy();
    } catch (error) {
      console.log("Error loading chart:", error);
    }
  };

  loadChart();
}, []);

  return (
    <div className="container mt-5">
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="analytics-card">
            <div className="section-header">
              <h2>Donors By Blood Group</h2>
            </div>

            <div
              className="chart-frame"
              style={{ height: "350px" }}
            >
              <canvas
                ref={chartRef}
                aria-label="Blood group distribution chart"
              />
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="analytics-card p-4">
            <div className="section-header">
              <h2>Recent Blood Requests</h2>
            </div>

            <table className="table mt-3">
              <tbody>
                <tr>
                  <td>A+ Blood Needed</td>
                  <td>
                    <span className="badge bg-danger">
                      Urgent
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>O- Blood Needed</td>
                  <td>
                    <span className="badge bg-warning">
                      Pending
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>B+ Blood Needed</td>
                  <td>
                    <span className="badge bg-success">
                      Completed
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BloodChart;
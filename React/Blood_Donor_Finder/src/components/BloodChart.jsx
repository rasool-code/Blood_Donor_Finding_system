import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function BloodChart() {

  const data = {

    labels: [
      "O+",
      "A+",
      "B+",
      "AB+"
    ],

    datasets: [
      {
        data: [35, 25, 20, 20],

        backgroundColor: [
          "#dc3545",
          "#198754",
          "#0d6efd",
          "#6f42c1"
        ]
      }
    ]
  };

  return (

    <div className="container mt-5">

      <div className="row">

        <div className="col-md-6">

          <div className="card custom-card p-4">

            <h5>
              Donors by Blood Group
            </h5>

            <Doughnut data={data} />

          </div>

        </div>

        <div className="col-md-6">

          <div className="card custom-card p-4">

            <h5>
              Recent Blood Requests
            </h5>

            <table className="table">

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
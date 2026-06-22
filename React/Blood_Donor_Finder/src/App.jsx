import "./App.css";

import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import RegisterDonor from "./components/RegisterDonor";
import SearchDonor from "./components/SearchDonor";
import DonorList from "./components/DonorList";
import RequestBlood from "./components/RequestBlood";
import Statistics from "./components/Statistics";
import BloodChart from "./components/BloodChart";
import Footer from "./components/Footer";
import RequestList from "./components/RequestList";
import AuthPage from "./components/AuthPage";
import Login from "./components/Login";
import Register from "./components/Register";
import ProtectedRoute from "./components/ProtectedRoute";

import "./styles/Hero.css";
import "./styles/BloodChart.css";
import "./styles/Footer.css";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Statistics />
      <BloodChart />
      <Footer />
    </>
  );
}

function App() {
  const [filters, setFilters] = useState({
    blood: "",
    city: "",
  });

  return (
    <Routes>
    
      <Route
          path="/"
          element={<AuthPage />}
        />

        <Route
          path="/auth"
          element={<AuthPage />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

      <Route
        path="/register-donor"
        element={
          <ProtectedRoute>
            <>
              <Navbar />
              <RegisterDonor />
            </>
          </ProtectedRoute>
        }
      />

      <Route
        path="/request-blood"
        element={
          <ProtectedRoute>
            <>
              <Navbar />
              <RequestBlood />
              <RequestList />
            </>
          </ProtectedRoute>
        }
      />

      <Route
        path="/donor-list"
        element={
          <ProtectedRoute>
            <>
              <Navbar />
              <SearchDonor
                onSearch={(blood, city) =>
                  setFilters({ blood, city })
                }
              />
              <DonorList filters={filters} />
            </>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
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
      <Route path="/" element={<Home />} />

      <Route
        path="/register-donor"
        element={
          <>
            <Navbar />
            <RegisterDonor />
          </>
        }
      />

      <Route
        path="/request-blood"
        element={
          <>
            <Navbar />
            <RequestBlood />
            <RequestList />
          </>
        }
      />

      <Route
        path="/Donor-list"
        element={
          <>
            <Navbar />

            <SearchDonor
              onSearch={(blood, city) =>
                setFilters({ blood, city })
              }
            />

            <DonorList filters={filters} />
          </>
        }
      />
    </Routes>
  );
}

export default App;
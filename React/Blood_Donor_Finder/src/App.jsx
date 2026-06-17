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

function Home() {
  const [filters, setFilters] = useState({
    blood: "",
    city: "",
  });

  return (
    <>
      <Navbar />

      <Hero />

      <SearchDonor
        onSearch={(blood, city) =>
          setFilters({ blood, city })
        }
      />

      <DonorList filters={filters} />

      <RequestBlood />
      <RequestList />

      <Statistics />
      <BloodChart />

      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      {/* Home Page */}
      <Route path="/" element={<Home />} />

      {/* Donor Registration Page */}
      <Route
        path="/register-donor"
        element={
          <>
            <Navbar />
            <RegisterDonor />
            <Footer />
          </>
        }
      />
    </Routes>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Movies from "./pages/Movies";
import Shows from "./pages/Shows";
import Seats from "./pages/Seats";


import ConfirmBooking from "./pages/ConfirmBooking";
import Payment from "./pages/Payment";
import MyBookings from "./pages/MyBookings";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* LOGIN & REGISTER */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* MOVIES PAGE */}
        <Route
          path="/movies"
          element={
            <>
              <Navbar />
              <Movies />
              <Footer />
            </>
          }
        />

        {/* DEFAULT HOMEPAGE = MOVIES */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Movies />
              <Footer />
            </>
          }
        />

        {/* USER PAGES */}
        <Route path="/shows/:movieId" element={<Shows />} />
        <Route path="/seats/:showId" element={<Seats />} />
        <Route path="/confirm/:showId" element={<ConfirmBooking />} />
        <Route path="/payment/:bookingRef" element={<Payment />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />

        <Route path="/contact" element={<Contact />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";

import Hero from "./components/Hero";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./components/Login";
import DashboardHero from "./components/Dashboard/DashboardHero";
import Payment from "./components/Payment/Payment";
import Reviews from "./components/Reviews/Reviews";
import SeatSelection from "./components/SeatSelection/SeatSelection";
import Ticket from "./components/Ticket/Ticket";
import Tracking from "./components/Tracking/Tracking";
import MyBookings from "./components/Bookings/MyBookings";

import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>

          {/* PUBLIC ROUTES */}
          <Route
            index
            element={
              <>
                <Hero />
                <About />
                <Contact />
              </>
            }
          />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="login" element={<Login />} />

          {/* PROTECTED DASHBOARD & PAGES */}
          <Route
            path="dashboard"
            element={
              <PrivateRoute>
                <DashboardHero />
              </PrivateRoute>
            }
          />
          <Route
            path="payment"
            element={
              <PrivateRoute>
                <Payment />
              </PrivateRoute>
            }
          />
          <Route
            path="reviews"
            element={
              <PrivateRoute>
                <Reviews />
              </PrivateRoute>
            }
          />
          <Route
            path="seat"
            element={
              <PrivateRoute>
                <SeatSelection />
              </PrivateRoute>
            }
          />
          <Route
            path="book-flight"
            element={
              <PrivateRoute>
                <SeatSelection />
              </PrivateRoute>
            }
          />
          <Route
            path="ticket"
            element={
              <PrivateRoute>
                <Ticket />
              </PrivateRoute>
            }
          />
          <Route
            path="tracking"
            element={
              <PrivateRoute>
                <Tracking />
              </PrivateRoute>
            }
          />
          <Route
            path="my-bookings"
            element={
              <PrivateRoute>
                <MyBookings />
              </PrivateRoute>
            }
          />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import React from "react";

function Admin() {
  return (
    <section id="admin" className="page active">
      <div className="admin-container">
        <div className="admin-sidebar glass-card">
          <h2>Admin Panel</h2>
          <ul className="admin-menu">
            <li className="active"><a href="#admin-flights">Flights</a></li>
            <li><a href="#admin-bookings">Bookings</a></li>
            <li><a href="#admin-passengers">Passengers</a></li>
            <li><a href="#admin-analytics">Analytics</a></li>
          </ul>
        </div>

        <div className="admin-content">
          <div className="admin-header glass-card">
            <h1>Flight Management</h1>
            <button className="neon-button">Add New Flight</button>
          </div>

          <div className="admin-table glass-card">
            <table>
              <thead>
                <tr>
                  <th>Flight ID</th>
                  <th>Route</th>
                  <th>Date</th>
                  <th>Seats</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>AA1234</td>
                  <td>JFK → LHR</td>
                  <td>Dec 25, 2024</td>
                  <td>150/200</td>
                  <td>$1,299</td>
                  <td>
                    <button className="action-btn edit">Edit</button>
                    <button className="action-btn delete">Delete</button>
                  </td>
                </tr>
                <tr>
                  <td>BA5678</td>
                  <td>LHR → CDG</td>
                  <td>Dec 26, 2024</td>
                  <td>180/200</td>
                  <td>$899</td>
                  <td>
                    <button className="action-btn edit">Edit</button>
                    <button className="action-btn delete">Delete</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="analytics-section glass-card">
            <h2>Booking Analytics</h2>
            <div className="analytics-charts">
              <div className="chart-placeholder">
                <div className="chart-bar" style={{ height: "60%" }}></div>
                <div className="chart-bar" style={{ height: "80%" }}></div>
                <div className="chart-bar" style={{ height: "45%" }}></div>
                <div className="chart-bar" style={{ height: "90%" }}></div>
                <div className="chart-bar" style={{ height: "70%" }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Admin;

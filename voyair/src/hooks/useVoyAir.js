import { useEffect, useState } from "react";

export default function useVoyAir() {

  /* ================================
      GLOBAL STATES
  ================================= */
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedClass, setSelectedClass] = useState(
    sessionStorage.getItem("selectedClass") || ""
  );
  const [flight, setFlight] = useState(
    sessionStorage.getItem("selectedFlight") || ""
  );

  /* ================================
      SEAT SELECTION
  ================================= */
  const toggleSeat = (seat) => {
    setSelectedSeats((prev) => {
      if (prev.includes(seat)) {
        return prev.filter((s) => s !== seat);
      }
      return [...prev, seat];
    });
  };

  const proceedToPayment = () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat");
      return;
    }
    sessionStorage.setItem("selectedSeats", JSON.stringify(selectedSeats));
    window.location.href = "/payment";
  };

  /* ================================
      PAYMENT
  ================================= */
  const processPayment = (navigate) => {
    setTimeout(() => {
      navigate("/ticket");
    }, 2000);
  };

  /* ================================
      CLASS SELECTION
  ================================= */
  const selectClass = (className) => {
    sessionStorage.setItem("selectedClass", className);
    setSelectedClass(className);
    setTimeout(() => {
      window.location.href = "/seats";
    }, 500);
  };

  /* ================================
      FLIGHT BOOKING
  ================================= */
  const bookFlight = (route, price) => {
    sessionStorage.setItem("selectedFlight", route);
    sessionStorage.setItem("flightPrice", price);
    window.location.href = "/seats";
  };

  /* ================================
      TICKET
  ================================= */
  const downloadTicket = () => {
    alert("Ticket downloaded successfully!");
  };

  const printTicket = () => {
    window.print();
  };

  /* ================================
      REVIEWS AUTO SCROLL
  ================================= */
  useEffect(() => {
    const slider = document.querySelector(".reviews-slider");
    if (!slider) return;

    let scroll = 0;
    const interval = setInterval(() => {
      scroll += 1;
      if (scroll >= slider.scrollWidth - slider.clientWidth) scroll = 0;
      slider.scrollLeft = scroll;
    }, 40);

    return () => clearInterval(interval);
  }, []);

  /* ================================
      SCROLL ANIMATIONS
  ================================= */
  useEffect(() => {
    const onScroll = () => {
      const fadeElements = document.querySelectorAll(".fade-in-up");
      fadeElements.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 150) {
          el.classList.add("visible");
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ================================
      PARTICLES
  ================================= */
  useEffect(() => {
    const container = document.querySelector(".animated-particles");
    if (!container) return;

    for (let i = 0; i < 30; i++) {
      const p = document.createElement("div");
      p.className = "particle";
      container.appendChild(p);
    }
  }, []);

  return {
    selectedSeats,
    toggleSeat,
    proceedToPayment,
    selectClass,
    bookFlight,
    processPayment,
    downloadTicket,
    printTicket,
    selectedClass,
    flight
  };
}

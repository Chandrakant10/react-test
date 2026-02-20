import React, { useState, useRef } from "react";
import { Calendar } from "primereact/calendar";
import { OverlayPanel } from "primereact/overlaypanel";
import { FaChevronDown } from "react-icons/fa";

const Customers = () => {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const fromDateRef = useRef(null);
  const toDateRef = useRef(null);

  return (
    <div className="flex gap-4 items-center">
      {/* From Date Dropdown */}
      <div className="relative">
        <button
          className="flex items-center justify-between w-40 bg-gray-100 px-4 py-2 rounded-lg shadow-md"
          onClick={(e) => fromDateRef.current.toggle(e)}
        >
          {fromDate ? fromDate.toLocaleDateString() : "From Date"}
          <FaChevronDown className="ml-2 text-gray-600" />
        </button>
        <OverlayPanel ref={fromDateRef} className="shadow-lg p-2">
          <Calendar
            value={fromDate}
            onChange={(e) => setFromDate(e.value)}
            inline
          />
        </OverlayPanel>
      </div>

      {/* To Date Dropdown */}
      <div className="relative">
        <button
          className="flex items-center justify-between w-40 bg-gray-100 px-4 py-2 rounded-lg shadow-md"
          onClick={(e) => toDateRef.current.toggle(e)}
        >
          {toDate ? toDate.toLocaleDateString() : "To Date"}
          <FaChevronDown className="ml-2 text-gray-600" />
        </button>
        <OverlayPanel ref={toDateRef} className="shadow-lg p-2">
          <Calendar
            value={toDate}
            onChange={(e) => setToDate(e.value)}
            inline
          />
        </OverlayPanel>
      </div>
    </div>
  );
};

export default Customers;

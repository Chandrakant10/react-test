import React, { useState } from "react";
import { Button } from "primereact/button";
import { Calendar } from "primereact/calendar";
import { Dropdown } from "primereact/dropdown";

const CalendarDropdownButton = () => {
  const [selectedDate, setSelectedDate] = useState(null); // For the Calendar input
  const [dropdownVisible, setDropdownVisible] = useState(false); // For controlling dropdown visibility

  const handleButtonClick = () => {
    setDropdownVisible(!dropdownVisible); // Toggle dropdown visibility
  };

  const handleDateChange = (e) => {
    setSelectedDate(e.value); // Update the selected date when the calendar value changes
    setDropdownVisible(false); // Close the dropdown after selection
  };

  return (
    <div className="flex items-center justify-center mt-4">
      <Button
        label="Open Calendar"
        icon="pi pi-calendar"
        onClick={handleButtonClick}
        className="p-button-outlined"
      />

      {dropdownVisible && (
        <div className="absolute mt-2">
          <Calendar
            value={selectedDate}
            onChange={handleDateChange}
            showIcon
            inline
          />
        </div>
      )}
    </div>
  );
};

export default CalendarDropdownButton;

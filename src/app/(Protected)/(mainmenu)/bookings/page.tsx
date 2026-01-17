"use client";
import Calendar from "@/components/calender/Calender2";
import { Button } from "antd";
import React from "react";

function Booking() {
  return (
    <div>
      <div className=" flex justify-end  items-center pr-[16] pt-[10] pb-[10] w-full">
        <Button type="primary" style={{ padding: "4px 15px" }}>
          New Bookings
        </Button>
      </div>
      <div className="max-h-screen bg-gray-100">
        <Calendar />
      </div>
    </div>
  );
}

export default Booking;

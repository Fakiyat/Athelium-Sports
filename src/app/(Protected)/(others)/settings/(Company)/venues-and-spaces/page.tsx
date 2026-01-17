"use client";
import { Venue } from "@/components/venues/types";
import { VenueFormModal } from "@/components/venues/venueFormModal";
import { VenueTable } from "@/components/venues/venueTable";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Divider, Input, message } from "antd";
import React, { useEffect, useState } from "react";
import { App as AntDApp } from "antd";

const API_Venue = "http://localhost:8000/api/companies";
const API_ENDPOINTS = {
  venues: `${API_Venue}/venue/`, //GET
  createVenue: `${API_Venue}/venue/`, //POST
  updateVenue: (id: string) => `${API_Venue}/venue/${id}/`, //PUT
  deleteVenue: (id: string) => `${API_Venue}/venue/${id}/`, //DELETE
};

const VenuePage = () => {
  const [venueTable, setVenueTable] = useState<Venue[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingVenue, setEditingVenue] = useState<Venue | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { message } = AntDApp.useApp();

  //getting access token from cookies
  const getAccessToken = async (): Promise<string | null> => {
    try {
      const response = await fetch("/set-cookies", {
        method: "GET",
        credentials: "include",
      });
      if (!response.ok) {
        return null;
      }

      const data = await response.json();
      return data.access_token;
    } catch (error) {
      console.error("Error fetching access token:", error);
      return null;
    }
  };

  // Create headers with the access token
  const createAuthHeaders = async (): Promise<HeadersInit> => {
    const token = await getAccessToken();
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    return headers;
  };
  //Map API response to frontend format
  const mapApiResponseToVenues = (apiData: any): Venue => {
    return {
      ...apiData,
      key: apiData.id || apiData.key,
      id: apiData.id,
    };
  };

  //Load all Venues on mount
  useEffect(() => {
    const fetchVenues = async () => {
      setLoading(true);

      try {
        const token = await getAccessToken();
        if (!token) {
          message.error("No access token found. Please login again.");
          setLoading(false);
          return;
        }
        const headers = await createAuthHeaders();
        const res = await fetch(API_ENDPOINTS.venues, {
          method: "GET",
          headers,
          credentials: "include",
        });

        if (!res.ok) {
          message.error("Failed to fetch venues. Please try again.");
          setVenueTable([]);
          return;
        }

        const data = await res.json();
        if (!Array.isArray(data)) {
          console.error("Invalid data:", data);
          message.error("Invalid data format received");
          setVenueTable([]);
          return;
        }
        // Map API response to frontend format
        const mappedData = data.map(mapApiResponseToVenues);
        setVenueTable(mappedData);
      } catch (error) {
        console.error("Network error:", error);
        message.error("Network error. Please check your connection.");
        setVenueTable([]);
      } finally {
        setLoading(false);
      }
    };
    fetchVenues();
  }, []);

  const handleAddVenue = async (newVenue: Venue) => {
    try {
      const token = await getAccessToken();
      if (!token) {
        message.error("No access token found. Please login again.");
        throw new Error("No access token found");
      }
      const venueData = {
        ...newVenue,
        key: newVenue.id || newVenue.key, // Ensure key is set for the table
      };

      const headers = await createAuthHeaders();
      const res = await fetch(API_ENDPOINTS.createVenue, {
        method: "POST",
        headers,
        body: JSON.stringify(venueData),
        credentials: "include",
      });
      if (!res.ok) {
        message.error("Failed to add venue. Please try again.");
        throw new Error("Failed to add venue");
      }
      const data = await res.json();
      const newVenueWithKey = mapApiResponseToVenues(data);
      //update the state with the new venue
      setVenueTable((prev) => [...prev, newVenueWithKey]);
      message.success("Venue added successfully");
      // Reset form fields after submission
      setModalOpen(false);
      setEditingVenue(null);
    } catch (err) {
      message.error("An error occurred while adding the venue");
      console.error("Error adding venue:", err);
    }
  };

  // Editing a venue
  const handleEditClick = (venue: Venue) => {
    setEditingVenue(venue);
    setModalOpen(true);
  };

  // updating venue
  const handleUpdateVenue = async (id: string, updatedVenue: Venue) => {
    try {
      const token = await getAccessToken();
      if (!token) {
        message.error("No access token found. Please login again.");
        throw new Error("No access token found");
      }
      const headers = await createAuthHeaders();
      const res = await fetch(API_ENDPOINTS.updateVenue(id), {
        method: "PUT",
        headers,
        credentials: "include",
        body: JSON.stringify(updatedVenue),
      });
      if (!res.ok) {
        message.error("Failed to update venue.");
        throw new Error("Failed to update venue");
      }
      const updatedVenueData = await res.json();
      //update Venue table with the updated venue
      setVenueTable((prev) =>
        prev.map((venue) =>
          venue.key === id
            ? { ...venue, ...updatedVenueData, ...updatedVenue }
            : venue
        )
      );
      message.success("Venue updated successfully");
    } catch (err) {
      message.error("An error occurred while updating the venue");
      console.error("Error updating venue:", err);
    }
  };

  // deleting a venue
  const handleDeleteVenue = async (id: string) => {
    try {
      const token = await getAccessToken();
      if (!token) {
        message.error("No access token found. Please login again.");
        throw new Error("No access token found");
      }

      const headers = await createAuthHeaders();
      const res = await fetch(API_ENDPOINTS.deleteVenue(id), {
        method: "DELETE",
        headers,
        credentials: "include",
      });
      if (!res.ok) {
        message.error("Failed to delete venue. Please try again.");
        throw new Error("Failed to delete venue");
      }

      // Remove the deleted venue from the state
      setVenueTable((prev) => prev.filter((venue) => venue.id !== id));
      message.success("Venue deleted successfully");
    } catch (err) {
      message.error("An error occurred while deleting the venue");
      console.error("Error deleting venue:", err);
    }
  };

  //Filtered Members based on search teram, for search purpose
  const filteredList = Array.isArray(venueTable)
    ? venueTable.filter((venue) => {
        const serachLower = searchTerm.toLowerCase();

        return (
          venue.name?.toLowerCase().includes(serachLower) ||
          venue.description?.toLowerCase().includes(serachLower) ||
          venue.location?.toLowerCase().includes(serachLower)
        );
      })
    : [];

  return (
    <AntDApp>
      <div className="flex flex-col gap-[16px] ">
        {/* Header */}
        <div className="flex flex-col gap-[4px] leading-[20px]">
          <span className="text-[20px] font-semibold">Venues </span>
          <span className="text-[14px] text-[#8A8A8A]">
            Manage your sports facilities and locations
          </span>
        </div>
        {/* search bar */}
        <div className="flex justify-between items-center   ">
          <Input
            type="search"
            placeholder="Search venues here"
            style={{ width: "264px", height: "32px" }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            allowClear
            addonAfter={
              <SearchOutlined
                style={{
                  width: "14px",
                  height: "14px",
                  color: "#8A8A8A",
                  cursor: "pointer",
                }}
              />
            }
          />

          <Button
            type="default"
            onClick={() => setModalOpen(true)}
            style={{
              color: "#0ACC00",
              borderColor: "#0ACC00",
              width: "129px",
              height: "32px",
              padding: "4px 16px",
            }}
            className="!bg-white  hover:!bg-green-600 hover:!text-white transition duration-200"
          >
            <span style={{ fontSize: "14px" }}>+</span>
            New Venue
          </Button>
        </div>
        {/* Divider */}
        <div style={{ maxWidth: "100%" }}>
          <Divider
            plain
            style={{
              margin: "0 auto",
              color: "#000",
              borderColor: "#E5E5E5",
            }}
          ></Divider>
        </div>
        <div className="overflow-auto max-h-[480px] w-full">
          <VenueTable
            data={searchTerm ? filteredList : venueTable}
            onEdit={handleEditClick}
            onDelete={handleDeleteVenue}
            loading={loading}
          />
        </div>
        <VenueFormModal
          open={modalOpen}
          onClose={() => {
            setModalOpen(false);
            setEditingVenue(null);
          }}
          onSubmit={handleAddVenue}
          initialValues={editingVenue}
          onUpdate={handleUpdateVenue}
        />
      </div>
    </AntDApp>
  );
};

export default VenuePage;

"use client";
import { MembersFormModal } from "@/components/members/MembersFormModal";
import { MemberTable } from "@/components/members/membersTable";
import { Members } from "@/components/members/types";
import { SearchOutlined } from "@ant-design/icons";
import { App, Button, Divider, Input, message } from "antd";
import React, { useEffect, useState } from "react";

const API_Business = "http://localhost:8000/api/companies/business";
const API_Role_Assign = "http://localhost:8000/api/companies/company";
const API_ENDPOINTS = {
  listUsers: `${API_Business}/list-users/`,
  createUser: `${API_Business}/invite-user/`,
  updateUser: (id: string) => `${API_Business}-users/${id}/`,
  deleteUser: (id: string) => `${API_Business}-users/${id}/delete/`,
  assigneRole: (id: string) => `${API_Role_Assign}/users/${id}/assign-role/`,
  // createRole: (id: string) => `${API_Role_Assign}/assign-role/`,
};

const MembersPage = () => {
  const [listTable, setListTable] = useState<Members[]>([]);
  const [openModal, setModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingMember, setEditingMember] = useState<Members | null>(null);
  const [loading, setLoading] = useState(false);
  const { message } = App.useApp();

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

  // Helper function to handle API errors
  // const handleApiError = async (res: Response, operation: string) => {
  //   if (res.status === 401) {
  //     message.error("Authentication expired. Please login again.");
  //     // Optionally redirect to login page
  //     // window.location.href = "/login";
  //     return;
  //   }
  //   if (res.status === 403) {
  //     message.error("You don't have permission to perform this action.");
  //     return;
  //   }
  //   if (res.status === 422) {
  //     // Validation errors
  //     try {
  //       const errorData = await res.json();
  //       if (errorData.detail && Array.isArray(errorData.detail)) {
  //         const validationErrors = errorData.detail
  //           .map(
  //             (err: any) => `${err.loc?.join(" -> ") || "Field"}: ${err.msg}`
  //           )
  //           .join("\n");
  //         message.error(`Validation Error:\n${validationErrors}`);
  //       } else {
  //         message.error(
  //           errorData.detail ||
  //             `Validation failed for ${operation.toLowerCase()}`
  //         );
  //       }
  //     } catch {
  //       message.error(`Validation failed for ${operation.toLowerCase()}`);
  //     }
  //     return;
  //   }

  //   try {
  //     const contentType = res.headers.get("content-type");
  //     if (contentType && contentType.includes("application/json")) {
  //       const errorData = await res.json();
  //       const errorMessage =
  //         errorData.detail ||
  //         errorData.message ||
  //         `Failed to ${operation.toLowerCase()}`;
  //       message.error(errorMessage);
  //     } else {
  //       const text = await res.text();
  //       console.error(`${operation} failed:`, text);
  //       message.error(`Failed to ${operation.toLowerCase()}`);
  //     }
  //   } catch {
  //     message.error(`Failed to ${operation.toLowerCase()}`);
  //   }
  // };
  //Map API response to frontend format
  const mapApiResponseToMember = (apiData: any): Members => {
    return {
      ...apiData,
      key: apiData.id || apiData.key,
      id: apiData.id,
      //Ensuring Role is mapped properly
      role: apiData.role_id || apiData.role || 2, // Default to Customer if no role
    };
  };

  //Load all users on mount
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);

      try {
        const token = await getAccessToken();
        if (!token) {
          message.error("No access token found. Please login again.");
          setLoading(false);
          return;
        }
        const headers = await createAuthHeaders();
        const res = await fetch(API_ENDPOINTS.listUsers, {
          method: "GET",
          headers,
          credentials: "include",
        });

        if (!res.ok) {
          // await handleApiError(res, "Load Users");
          setListTable([]);
          return;
        }

        const data = await res.json();
        if (!Array.isArray(data)) {
          console.error("Invalid data:", data);
          message.error("Invalid data format received");
          setListTable([]);
          return;
        }
        // Map API response to frontend format
        const mappedData = data.map(mapApiResponseToMember);
        setListTable(mappedData);
      } catch (error) {
        console.error("Network error:", error);
        message.error("Network error. Please check your connection.");
        setListTable([]);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Helper function to get role ID from role name/object
  const getRoleId = (role: any): number | null => {
    if (typeof role === "number") {
      return role; // Already a number
    }
    if (typeof role === "string") {
      // If it's a string that represents a number
      const parsed = parseInt(role);
      return isNaN(parsed) ? null : parsed;
    }
    // if (typeof role === "object" && role?.id) {
    //   return typeof role.id === "number" ? role.id : parseInt(role.id);
    // }
    return null;
  };

  //add memebers POST
  const handleAddMember = async (newMember: Members) => {
    try {
      const token = await getAccessToken();
      if (!token) {
        message.error("No access token found. Please login again.");
        throw new Error("No access token found");
      }
      const memberData = {
        ...newMember,
        // Ensure consistent field names
        // confirmPassword: newMember.confirmPassword,
      };

      const headers = await createAuthHeaders();
      const res = await fetch(API_ENDPOINTS.createUser, {
        method: "POST",
        headers,
        credentials: "include",
        body: JSON.stringify(memberData),
      });
      if (!res.ok) {
        const text = await res.text();
        console.error("Add member raw response:", text); // 👈 Add this
        // await handleApiError(res, "Add member");
        throw new Error("Failed to add member");
      }
      const data = await res.json();
      // Map the response properly
      const newMemberWithKey = mapApiResponseToMember(data);
      // Initialize with default role display if role assignment will happen
      let finalMemberData = { ...newMemberWithKey };
      //update table
      // setListTable((prev) => [...prev, data]);
      // message.success("New member added:" + data.full_name);

      //Assigning Roles for new users
      if (data.id && newMember.role) {
        try {
          const roleId = getRoleId(newMember.role);

          if (roleId === null) {
            console.log("Invalid role ID:", newMember.role);
            message.error("Invalid role ID provided");
            return;
          }
          console.log("Assigning role:", newMember.role);
          const roleRes = await fetch(API_ENDPOINTS.assigneRole(data.id), {
            method: "PUT",
            headers,
            credentials: "include",
            body: JSON.stringify({ role_id: roleId }), // Send numeric role_id
          });

          if (!roleRes.ok) {
            console.warn("Role assignment failed, but user was created");
            // await handleApiError(roleRes, "Assign role");
            message.warning("User created but role assignment failed");
          } else {
            // Update the member with the assigned role
            const roleData = await roleRes.json();
            console.log("Role assignment response:", roleData);

            //Update the created member with role data
            finalMemberData = {
              ...finalMemberData,
              role: roleData.role || roleId, // Use role_id from response or fallback to provided role
              status:
                roleData.status !== undefined
                  ? roleData.status
                  : finalMemberData.status,
            };
            // Add the properly mapped member to the table
            setListTable((prev) => [...prev, finalMemberData]);
            message.success("Member added and role assigned!");
          }
        } catch (roleErr) {
          console.error("Role assignment error:", roleErr);
          message.warning("User created but role assignment failed");
          // Add user without role assignment
          setListTable((prev) => [...prev, finalMemberData]);
        }
      } else {
        // No role to assign, just add the user
        setListTable((prev) => [...prev, finalMemberData]);
        message.success("Member added successfully");
      }
    } catch (err) {
      console.error("Add member error:", err);
      throw err; // Re-throw to handle in form modal
    }
  };
  //-----------------------------------------------------------------------------------------------

  //----------------------------------------------------------------------------------------------------
  // Edit member click handler
  const handleEditClick = (member: Members) => {
    setEditingMember(member);
    setModalOpen(true);
  };

  //Update/edit members PUT
  const handleUpdateMember = async (
    id: string,
    updateData: Partial<Members>
  ) => {
    try {
      const token = await getAccessToken();
      if (!token) {
        message.error("No access token found. Please login again.");
        throw new Error("No access token found");
      }
      const headers = await createAuthHeaders();

      // First, update the user’s general info
      const res = await fetch(API_ENDPOINTS.updateUser(id), {
        method: "PUT",
        headers,
        credentials: "include",
        body: JSON.stringify(updateData),
      });

      if (!res.ok) {
        // await handleApiError(res, "Update member");
        throw new Error("Failed to update member");
      }

      const updatedData = await res.json();
      let updatedMember = mapApiResponseToMember(updatedData);
      // Prepare the final updated member data
      let finalUpdatedMember = { ...updatedMember };

      // Then, assign role if it's included in the updateData
      if (updateData.role) {
        try {
          const roleId = getRoleId(updateData.role);

          if (roleId === null) {
            console.log("Invalid role ID:", updateData.role);
            message.error("Invalid role ID provided");
            // Update the member without changing the role
            setListTable((prev) =>
              prev.map((member) =>
                member.key === id
                  ? { ...member, ...finalUpdatedMember }
                  : member
              )
            );
            return finalUpdatedMember;
          }

          console.log(
            "Updating role ID:",
            roleId,
            "for role:",
            updateData.role
          );

          const roleRes = await fetch(API_ENDPOINTS.assigneRole(id), {
            method: "PUT",
            headers,
            credentials: "include",
            body: JSON.stringify({ role_id: roleId }),
          });

          if (!roleRes.ok) {
            const errorText = await roleRes.text();
            console.error("Role assignment error:", errorText);
            message.error(
              `Failed to assign role: ${roleRes.status} ${roleRes.statusText}`
            );
            setListTable((prev) =>
              prev.map((member) =>
                member.key === id
                  ? { ...member, ...finalUpdatedMember }
                  : member
              )
            );
            throw new Error(`Failed to assign role: ${roleRes.status}`);
          }

          const roleData = await roleRes.json();
          console.log("Role assignment response:", roleData);

          // Update the member with the new role
          finalUpdatedMember = {
            ...finalUpdatedMember,
            role: roleData.role || roleId, // Use role_id from response or fallback to provided role
            status:
              roleData.status !== undefined
                ? roleData.status
                : finalUpdatedMember.status,
          };

          // Update the table with both user data and role data
          setListTable((prev) =>
            prev.map((member) =>
              member.key === id ? finalUpdatedMember : member
            )
          );

          message.success("Member updated and role assigned successfully");
          return updatedMember;
        } catch (roleErr) {
          console.error("Role assignment error:", roleErr);
          message.error("Member updated but role assignment failed");
          // Update table with basic info only
          setListTable((prev) =>
            prev.map((member) =>
              member.key === id ? { ...member, ...finalUpdatedMember } : member
            )
          );
          throw roleErr;
        }
      } else {
        // Update the table with just the basic member info
        setListTable((prev) =>
          prev.map((member) =>
            member.key === id ? finalUpdatedMember : member
          )
        );

        message.success("Member updated successfully");
        return finalUpdatedMember;
      }
    } catch (error) {
      console.error("Update member error:", error);
      message.error("Failed to update member");
      throw error;
    }
    //   // Update the table with the basic memebr info first
    //   setListTable((prev) =>
    //     prev.map((member) =>
    //       member.key === id ? { ...member, ...updatedMember } : member
    //     )
    //   );

    //   // Then, assign role if it's included in the updateData
    //   if (updateData.role) {
    //     try {
    //       const roleId = getRoleId(updateData.role);

    //       if (roleId === null) {
    //         console.log("Invalid role ID:", updateData.role);
    //         message.error("Invalid role ID provided");
    //         return updatedMember;
    //       }
    //       console.log(
    //         "updating role ID:",
    //         roleId,
    //         "for role:",
    //         updateData.role
    //       );

    //       const roleRes = await fetch(API_ENDPOINTS.assignRole(id), {
    //         method: "PUT",
    //         headers,
    //         credentials: "include",
    //         body: JSON.stringify({ role_id: roleId }),
    //       });

    //       if (!roleRes.ok) {
    //         const errorText = await roleRes.text();
    //         console.error("Role assignment error:", errorText);
    //         message.error(
    //           `Failed to assign role: ${roleRes.status} ${roleRes.statusText}`
    //         );
    //         throw new Error(`Failed to assign role: ${roleRes.status} `);
    //       }
    //       const roleData = await roleRes.json();
    //       updatedMember.role = roleData.role;
    //       updatedMember.status = roleData.status;

    //       // update the table again with the role data
    //       setListTable((prev) =>
    //         prev.map((member) =>
    //           member.key === id ? { ...member, ...roleData } : member
    //         )
    //       );
    //       // Show success message
    //       message.success("Member updated and role assigned successfully");
    //       return updatedMember;
    //     } catch (roleErr) {
    //       console.error("Role assignment error:", roleErr);
    //       message.error("member updated but role assignment failed");
    //       throw roleErr;
    //     }
    //   } else {
    //     message.success("Member updated successfully");
    //     return updatedMember;
    //   }
    // } catch (error) {
    //   console.error("Update member error:", error);
    //   message.error("Failed to update member");
    //   throw error; // Re-throw to handle in form modal
    // }
  };

  // Delete member DELETE
  const handleDeleteMember = async (id: string) => {
    try {
      const token = await getAccessToken();
      if (!token) {
        message.error("No access token found. Please login first.");
        return;
      }
      const headers = await createAuthHeaders();
      const res = await fetch(API_ENDPOINTS.deleteUser(id), {
        method: "DELETE",
        credentials: "include",
        headers,
      });

      if (!res.ok) {
        // await handleApiError(res, "Delete member");
        message.error("delete member");
        return;
      }

      //update table
      setListTable((prev) => prev.filter((member) => member.key !== id));
      message.success("Member deleted successfully");
    } catch (err) {
      console.error("Delete member error:", err);
      message.error("Failed to delete user");
    }
  };

  //Read one users data
  // const loadUserDetails = async (id: string) => {
  //   const res = await fetch(`/business-users/${id}/`);
  //   const data = await res.json();
  //   setEditingMember(data);
  //   setModalOpen(true);
  // };
  //-----------------------------------------------------------------------------------------------------------
  // Filter members based on search term
  const filteredList = Array.isArray(listTable)
    ? listTable.filter((member) => {
        const searchLower = searchTerm.toLowerCase();

        return (
          member.full_name?.toLowerCase().includes(searchLower) ||
          member.email?.toLowerCase().includes(searchLower)
        );
      })
    : [];

  return (
    <App>
      <div className="flex flex-col gap-[16px] ">
        {/* Header */}
        <div className="flex flex-col gap-[4px] leading-[20px]">
          <span className="text-[20px] font-semibold">Members </span>
          <span className="text-[14px] text-[#8A8A8A]">
            Check the list of members
          </span>
        </div>
        {/* search bar and add btn */}
        <div className="flex justify-between items-center   ">
          <Input
            type="search"
            aria-label="search"
            placeholder="Search members here"
            style={{ width: "264px", height: "32px" }}
            allowClear
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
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
            onClick={() => {
              setModalOpen(true);
              setEditingMember(null);
            }}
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
            Add Member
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
          <MemberTable
            list={searchTerm ? filteredList : listTable}
            onEdit={handleEditClick}
            onDelete={handleDeleteMember}
            loading={loading}
          />
        </div>
        <MembersFormModal
          open={openModal}
          onClose={() => {
            setModalOpen(false);
            setEditingMember(null);
          }}
          onSubmit={handleAddMember}
          initialValues={editingMember}
          onUpdate={handleUpdateMember}
        />
      </div>
    </App>
  );
};

export default MembersPage;

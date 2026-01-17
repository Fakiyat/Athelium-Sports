import { Button, Table } from "antd";
import { Members } from "./types";
import { useEffect, useRef, useState } from "react";
import { EyeInvisibleOutlined, EyeTwoTone } from "@ant-design/icons";
import { DeleteOutlineRounded, ModeEdit, Padding } from "@mui/icons-material";

interface Props {
  list: Members[];
  onEdit: (member: Members) => void;
  onDelete: (id: string) => void;
  loading?: boolean;
}
// Default dummy data to populate the table
// const defaultData: Members[] = [
//   {
//     full_name: "John Doe",
//     email: "john@example.com",
//     password: "********",
//     phone_number: "1234567890",
//     address: "123 Main St, City",
//     status: true,
//     role: "company",
//     key: "1",
//   },
//   {
//     full_name: "Jane Smith",
//     email: "jane@example.com",
//     password: "********",
//     phone_number: "9876543210",
//     address: "456 Oak St, Town",
//     status: false,
//     role: "company",
//     key: "2",
//   },
// ];
const ROLE_DISPLAY_MAP: Record<number, string> = {
  1: "Admin",
  2: "Customer",
  3: "User",
};
// Helper function to get role display name
const getRoleDisplayName = (role: any): string => {
  if (typeof role === "number") {
    return ROLE_DISPLAY_MAP[role] || `Role ${role}`;
  }
  if (typeof role === "object" && role?.name) {
    return role.name;
  }
  if (typeof role === "string") {
    // If it's a string number, convert and find display name
    const roleId = parseInt(role);
    if (!isNaN(roleId)) {
      return ROLE_DISPLAY_MAP[roleId] || role;
    }
    return role;
  }
  return "Unknown Role";
};

export const MemberTable = ({
  list,
  onEdit,
  onDelete,
  loading = false,
}: Props) => {
  //for dummy values
  // const dataSource = list && list.length > 0 ? list : defaultData;
  const [visiblePassword, setVisiblePassword] = useState<
    Record<string, boolean>
  >({});
  const timersRef = useRef<Record<string, NodeJS.Timeout>>({});

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach(clearTimeout);
      timersRef.current = {};
    };
  }, []);

  // for the password to be visible
  const toogleVisibility = (key: string) => {
    const isVisible = visiblePassword[key];

    if (!isVisible) {
      // Show password
      setVisiblePassword((prev) => ({
        ...prev,
        [key]: true,
      }));
      //  Clear existing timer if any
      if (timersRef.current[key]) {
        clearTimeout(timersRef.current[key]);
      }
      // Start timeout to auto-hide after 5 seconds
      timersRef.current[key] = setTimeout(() => {
        setVisiblePassword((prev) => ({ ...prev, [key]: false }));
        delete timersRef.current[key];
      }, 5000); // 5 seconds
    } else {
      // Hide immediately if already visible
      setVisiblePassword((prev) => ({ ...prev, [key]: false }));
      if (timersRef.current[key]) {
        clearTimeout(timersRef.current[key]);
        delete timersRef.current[key];
      }
    }
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "full_name",
      key: "full_name",
      // ellipsis: true,
      // width: "20%", // Use percentage instead of fixed width
      render: (_: string, record: Members) => (
        <div className="truncate">
          <span className="font-semibold">{record.full_name}</span>
        </div>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      ellipsis: true,
      width: "25%",
      // responsive: ["sm"], // Hide on very small screens
      render: (text: string) => <div className="truncate">{text || "N/A"}</div>,
    },
    {
      title: "Password",
      dataIndex: "password",
      key: "password",
      ellipsis: true,
      width: "15%",
      // responsive: ["md"], // Hide on mobile and tablet
      render: (text: string, record: Members) => (
        <div className="flex items-center  gap-3 ">
          <span>{visiblePassword[record.id] ? text : "••••••••"}</span>
          {visiblePassword[record.id] ? (
            <EyeTwoTone
              onClick={() => toogleVisibility(record.id)}
              style={{ cursor: "pointer", fontSize: "14px" }}
            />
          ) : (
            <EyeInvisibleOutlined
              onClick={() => toogleVisibility(record.id)}
              style={{ cursor: "pointer", fontSize: "14px" }}
            />
          )}
        </div>
      ),
    },
    {
      title: "Phone",
      dataIndex: "phone_number",
      key: "phone_number",
      ellipsis: true,
      width: "14%",
      // Only show on large screens
      render: (text: string) => <div className="truncate">{text || "N/A"}</div>,
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
      ellipsis: true,
      width: "10%",
      // responsive: ["md"],
      render: (role: any) => (
        <div className="truncate">{getRoleDisplayName(role)}</div>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: "10%",
      render: (value: boolean) => (
        <span
          className={`px-1 py-1 rounded text-white text-xs block text-center ${
            value ? "bg-green-500" : "bg-red-400"
          }`}
        >
          {value ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: "10%",
      render: (_: any, record: Members) => (
        <div className="flex gap-4">
          <Button onClick={() => onEdit(record)}>
            <ModeEdit style={{ fontSize: "16px", color: "#0ACC00" }}></ModeEdit>
          </Button>
          <Button danger onClick={() => onDelete(record.key)}>
            <DeleteOutlineRounded
              style={{ fontSize: "16px" }}
            ></DeleteOutlineRounded>
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Table
      rowKey="key"
      dataSource={list}
      columns={columns}
      loading={loading}
      pagination={{
        position: ["bottomCenter"],
        defaultPageSize: 8,
        responsive: true,
        showSizeChanger: false,
        showQuickJumper: false,

        size: "default",

        // Use simple pagination on small screens
      }}
      sticky
      scroll={{ x: "max-content" }}
    />
  );
};

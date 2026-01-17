"use client";
import React from "react";
import { DownOutlined, LogoutOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Dropdown, message, Space } from "antd";
import { useRouter } from "next/navigation";

const DropDown: React.FC = () => {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const res = await fetch("/logout", {
        method: "POST",
        credentials: "include",
      });
      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.message || "logout failed");
      }
      router.push("/login");
    } catch (err: any) {
      message.error(err.message || "Logout Failed");
    }
  };

  const items: MenuProps["items"] = [
    {
      label: "Profile",
      key: "profile",
    },
    {
      label: (
        <a href="/info" target="_blank" rel="noopener noreferrer">
          Info
        </a>
      ),
      key: "info",
    },
    {
      type: "divider",
    },
    {
      label: <span className="text-red-500"> Logout</span>,
      key: "logout",
      icon: <LogoutOutlined />,
      onClick: handleLogout,
    },
  ];

  return (
    <Dropdown menu={{ items }} trigger={["click"]}>
      <Space>
        <DownOutlined />
      </Space>
    </Dropdown>
  );
};

export default DropDown;

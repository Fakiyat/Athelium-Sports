import BreadCrumb from "@/components/breadCrumb/BreadCrumb";
import Sidebar from "@/components/navigation/sidebarMain";
import { SearchOutlined } from "@ant-design/icons";
import { IconBell, IconCrown } from "@tabler/icons-react";
import { Button, Divider, Input } from "antd";

export default function mainMenuLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen max-h-screen flex-row pt-4 pb-4 pr-4">
      <Sidebar />

      <div className="flex-1 flex flex-col border border-gray-200 rounded-xl mt-4 md:mt-0 min-w-0">
        <main className="flex-1 bg-white rounded-xl flex flex-col min-h-0">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4 lg:py-5 gap-3 md:gap-0 flex-shrink-0">
            {/* Left: Breadcrumb */}
            <div className="flex-1 min-w-0 order-1">
              <BreadCrumb />
            </div>

            {/* Right: Premium Access & Bell */}
            <div className="flex items-center gap-3 flex-shrink-0 order-2 w-full md:w-auto justify-end">
              <Button
                type="primary"
                className="hidden sm:flex items-center"
                style={{
                  padding: "4px 15px",
                  background: "linear-gradient(90deg, #36A723, #0ACC00)",
                  gap: "8px",
                }}
              >
                <IconCrown size={20} />
                <span>Premium Access</span>
              </Button>

              {/* Mobile version - icon only
              <Button
                type="primary"
                className="flex sm:hidden items-center justify-center"
                style={{
                  padding: "8px",
                  background: "linear-gradient(90deg, #36A723, #0ACC00)",
                  minWidth: "36px",
                  height: "36px",
                }}
              >
                <IconCrown size={18} />
              </Button> */}

              <Button
                className="flex items-center justify-center"
                style={{
                  padding: "4px 8px",
                  minWidth: "36px",
                  height: "36px",
                }}
              >
                <IconBell stroke={1.2} size={17} />
              </Button>
            </div>
          </div>

          {/* Main Content Area - Scrollable Container for Tables */}
          <div className="flex-1 min-h-0 overflow-hidden sm:px-[32px] sm:py-[16px] md:px-[32px] md:py-[16px] ">
            <div className="flex-1/2 h-full w-full">{children}</div>
          </div>
        </main>
      </div>
    </div>
  );
}

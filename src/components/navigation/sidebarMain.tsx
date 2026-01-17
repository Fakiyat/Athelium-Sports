// components/Sidebar.tsx
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { UserOutlined } from "@ant-design/icons";
import { Avatar, Button, Typography } from "antd";

import DropDown from "../dropdown/dropdown";

import { mainSideBarGroup, settingsRouteGroups } from "./newRoutes";
import { ChevronLeft } from "@mui/icons-material";

function Sidebar() {
  // const router = useRouter();
  const pathname = usePathname();
  // const routes = useMemo(() => getRoutesForPaths(pathname), [pathname]);
  const isInSettings = pathname.startsWith("/settings"); // this is for the logo and image it will disappear when we are in settings page

  const { Paragraph } = Typography;
  // const permisssionWiseMenu = useMemo(() => {
  //   return routes;
  // }, [routes]);
  return (
    <aside className="w-67 flex flex-col justify-between  pt-[12] pb-[12] pr-[20] pl-[20]">
      <div className="space-y-[16px]">
        {!isInSettings && (
          <Paragraph className=" pt-[10] pb-[10] flex items-center  ">
            <div className="flex items-center gap-[10] px-[10] py-[10]  ">
              <Image
                src="/images/RK-logo.png"
                alt="logo"
                width={40}
                height={40}
              />
              <span className="text-[25px]">Real Kashmir</span>
            </div>
          </Paragraph>
        )}
        {pathname.startsWith("/settings") && (
          <div>
            <Link
              href="/bookings" // or /bookings or whatever "home" you want
              className="flex items-center gap-[10] text-sm text-gray-900 pt-[10] pb-[10] "
            >
              <ChevronLeft fontSize="medium" className="text-gray-900" />
              <span className="capitalize text-black text-[18px]  font-semibold">
                {pathname.split("/")[1]}
              </span>
            </Link>
          </div>
        )}
        <div className="flex flex-col  ">
          {(pathname.startsWith("/settings")
            ? settingsRouteGroups
            : mainSideBarGroup
          ).map((group, i) => (
            <div key={group.label + i}>
              {group.label && (
                <div className="text-xs uppercase text-gray-400  pb-[4px] leading-[22px] ">
                  {group.label}
                  {""}
                </div>
              )}

              <ul>
                {group.children.map((item) => (
                  <Link href={item.href} key={item.label}>
                    <Button
                      block
                      style={{
                        justifyContent: "flex-start",
                        padding: "8px 16px",
                        gap: "8px",
                        lineHeight: "22px",
                        fontSize: "14px",
                        fontWeight: "medium",
                        borderRadius: "8px",
                        color: pathname === item.href ? "#000" : "#6b7280",
                      }}
                      type={pathname === item.href ? "default" : "text"}
                      icon={item.icon}
                    >
                      {item.label}
                    </Button>
                  </Link>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-black">
        <Avatar icon={<UserOutlined />} />
        <div className="flex flex-col">
          <div className="font-medium">Jibran Qadri</div>
          <div className="text-xs text-gray-400 ">Operation Manager</div>
        </div>
        <div className="flex items-center justify-end flex-1">
          <DropDown />
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;

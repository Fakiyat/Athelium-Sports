"use client";

import { Breadcrumb } from "antd";

import { usePathname } from "next/navigation";

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const BreadCrumb = () => {
  const pathname = usePathname(); // e.g., "/settings"
  const pathnames = pathname.split("/").filter((item) => item); // ["settings"]

  const items = [];

  // Check if we're on the settings base path
  // if (pathname === "/settings") {
  //   items.push({ title: <span></span> });
  // } else {
  // Default logic
  {
    items.push({
      title: pathnames.length > 0 ? <span>Main Menu</span> : "",
    });

    items.push(
      ...pathnames.map((name, index) => {
        // const routeTo = "/" + pathnames.slice(0, index + 1).join("/");
        const label = capitalize(decodeURIComponent(name));
        const isLast = index === pathnames.length - 1;

        return {
          title: isLast ? <span>{label}</span> : <span>{label}</span>,
        };
      })
    );
  }

  return <Breadcrumb items={items} />;
};

export default BreadCrumb;

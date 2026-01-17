import {
  IconArrowsShuffle,
  IconArrowsSplit,
  IconBriefcase2,
  IconBuildingStadium,
  IconCalendarTime,
  IconCalendarWeek,
  IconClock,
  IconFilterDollar,
  IconHourglassEmpty,
  IconLock,
  IconPalette,
  IconSettings,
  IconTrophy,
  IconUser,
  IconUsersGroup,
  IconUserShield,
} from "@tabler/icons-react";
import { PATHS } from "./constants";
import { barGroupType } from "./types";

export const mainSideBarGroup: barGroupType[] = [
  {
    label: "Main-Menu",
    children: [
      {
        label: "Bookings",
        href: PATHS.BOOKINGS,
        icon: <IconCalendarWeek stroke={1.3} size={19} />,
      },
      {
        label: "Teams",
        href: PATHS.TEAMS,
        icon: <IconUsersGroup stroke={1.3} size={19} />,
      },
      {
        label: "Coaches",
        href: PATHS.COACHES,
        icon: <IconUser stroke={1.3} size={19} />,
      },
      {
        label: "Tournaments",
        href: PATHS.TOURNAMENTS,
        icon: <IconTrophy stroke={1.2} size={19} />,
      },
    ],
  },
  {
    label: "Others",
    children: [
      {
        label: "Settings",
        href: PATHS.SETTINGS_BASICS,
        icon: <IconSettings stroke={1.2} size={19} />,
      },
    ],
  },
];

const companyRouteGroups: barGroupType[] = [
  {
    label: "Company",
    children: [
      {
        label: "Basics",
        href: PATHS.SETTINGS_BASICS,
        icon: <IconBriefcase2 stroke={1.2} size={19} />,
      },
      {
        label: "Venues and Spaces",
        href: PATHS.SETTINGS_VENUES_AND_SPACES,
        icon: <IconBuildingStadium stroke={1.2} size={19} />,
      },
      {
        label: "Hours of Availability",
        href: PATHS.SETTINGS_HOURS_OF_AVAILABILITY,
        icon: <IconClock stroke={1.2} size={19} />,
      },
    ],
  },
];
const bookingsRouteGroups: barGroupType[] = [
  {
    label: "Bookings Settings",
    children: [
      {
        label: "Lock-In & Repetition",
        href: PATHS.SETTINGS_LOCK_IN_AND_REPETITION,
        icon: <IconLock stroke={1.2} size={19} />,
      },
      {
        label: "Coloring",
        href: PATHS.SETTINGS_COLORING,
        icon: <IconPalette stroke={1.2} size={19} />,
      },
      {
        label: "Custom Information",
        href: PATHS.SETTINGS_CUSTOM_INFORMATION,
        icon: <IconUser stroke={1.2} size={19} />,
      },
    ],
  },
];
const rulesRouteGroups: barGroupType[] = [
  {
    label: "Rules ",
    children: [
      {
        label: "Conditions",
        href: PATHS.SETTINGS_CONDITIONS,
        icon: <IconArrowsShuffle stroke={1.2} size={19} />,
      },
      {
        label: "Pricing",
        href: PATHS.SETTINGS_PRICING,
        icon: <IconFilterDollar stroke={1.2} size={19} />,
      },
      {
        label: "Quotas",
        href: PATHS.SETTINGS_QUOTAS,
        icon: <IconArrowsSplit stroke={1.2} size={19} />,
      },
      {
        label: "Buffer Time",
        href: PATHS.SETTINGS_BUFFER_TIME,
        icon: <IconHourglassEmpty stroke={1.2} size={19} />,
      },
      {
        label: "Booking Window",
        href: PATHS.SETTINGS_BOOKING_WINDOW,
        icon: <IconCalendarTime stroke={1.2} size={19} />,
      },
    ],
  },
];
const workspaceRouteGroups: barGroupType[] = [
  {
    label: "Workspace",
    children: [
      {
        label: "Members",
        href: PATHS.SETTINGS_WORKSPACE_MEMBERS,
        icon: <IconUsersGroup stroke={1.2} size={19} />,
      },
      {
        label: "Roles & Permissions",
        href: PATHS.SETTINGS_WORKSPACE_ROLES_AND_PERMISSIONS,
        icon: <IconUserShield stroke={1.2} size={19} />,
      },
    ],
  },
];
// Add more paths here

export const settingsRouteGroups: barGroupType[] = [
  ...companyRouteGroups,
  ...bookingsRouteGroups,
  ...rulesRouteGroups,
  ...workspaceRouteGroups,
];
export const mainRouteGroups: barGroupType[] = [...mainSideBarGroup];

export const mapRoutesPath: Partial<Record<PATHS, barGroupType[]>> = {
  [PATHS.BOOKINGS]: mainRouteGroups,
  [PATHS.TEAMS]: mainRouteGroups,
  [PATHS.COACHES]: mainRouteGroups,
  [PATHS.TOURNAMENTS]: mainRouteGroups,
  [PATHS.SETTINGS]: settingsRouteGroups,
  [PATHS.SETTINGS_BASICS]: settingsRouteGroups,
  [PATHS.SETTINGS_HOURS_OF_AVAILABILITY]: settingsRouteGroups,
  [PATHS.SETTINGS_VENUES_AND_SPACES]: settingsRouteGroups,
};

export const getRoutesForPaths = (pathname: string): barGroupType[] => {
  if (pathname.startsWith("/bookings")) {
    return mainRouteGroups;
  }

  return mapRoutesPath[pathname as PATHS] || [];
};

export enum PATHS {
  BOOKINGS = "/bookings",
  TEAMS = "/teams",
  COACHES = "/coaches",
  TOURNAMENTS = "/tournaments",

  //Settings
  SETTINGS = "/settings",

  //Settings- Company
  SETTINGS_BASICS = `${SETTINGS}/basics`,
  SETTINGS_VENUES_AND_SPACES = `${SETTINGS}/venues-and-spaces`,
  SETTINGS_HOURS_OF_AVAILABILITY = `${SETTINGS}/hours-of-availability`,

  //Settings - Bookings
  SETTINGS_LOCK_IN_AND_REPETITION = `${SETTINGS}/lock-in&Repetition`,
  SETTINGS_COLORING = `${SETTINGS}/coloring`,
  SETTINGS_CUSTOM_INFORMATION = `${SETTINGS}/custom-Information`,

  //Settings - Rules
  SETTINGS_CONDITIONS = `${SETTINGS}/conditions`,
  SETTINGS_PRICING = `${SETTINGS}/pricing`,
  SETTINGS_QUOTAS = `${SETTINGS}/quotas`,
  SETTINGS_BUFFER_TIME = `${SETTINGS}/buffer-time`,
  SETTINGS_BOOKING_WINDOW = `${SETTINGS}/booking-window`,

  // Settings - WorkSpace
  SETTINGS_WORKSPACE_MEMBERS = `${SETTINGS}/members`,
  SETTINGS_WORKSPACE_ROLES_AND_PERMISSIONS = `${SETTINGS}/roles&permissions`,

  //Add more routes here
}

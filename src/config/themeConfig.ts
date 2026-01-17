// theme/themeConfig.ts
import { ThemeConfig } from "antd";

const lightTheme: ThemeConfig = {
  token: {
    colorPrimary: "#0ACC00",
    borderRadius: 8,
    fontFamily: "manrope",
  },
  components: {
    Layout: {
      bodyBg: "#F9F9F9",
      headerBg: "#F9F9F9",
      siderBg: "#263238",
    },
    Typography: {
      titleMarginTop: 0,
      titleMarginBottom: 0,
      paddingSM: 0,
      marginXXS: 0,
      marginXS: 0,
    },
  },
};

export default lightTheme;

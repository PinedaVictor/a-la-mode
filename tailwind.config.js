module.exports = {
  content: [
    "./src/*",
    "./index.html",
    "./src/components/**/*.{tsx, jsx, html, js, ts}",
    "./src/pages/*",
  ],
  theme: {
    extend: {},
    colors: {
      transparent: "transparent",
      current: "currentColor",
      offBlack: "#1b1b1b",
      yellow: "#e6a902",
      tan: "#d9cab8",
      offWhite: "#ebf2fa",
      satBlack: "#000000",
      orange: "#ec4826",
      blue: "#004fee",
      grey: "#dddddd",
      iBlue: "#147EFB",
      iGrey: "#E5E5EA",
      // iMessage dark-mode received bubble, for the contact form.
      iGreyDark: "#3A3A3C",
      red: "#d93030",
      green: "#04BF20",
      lightOrange: "#EB976E",
    },
    fontFamily: {
      BN: ["BebasNeue"],
      TY: ["Tommy"],
      BR: ["BAYER"],
      SFM: ["sanfranmid"],
      SFR: ["reg"],
    },
  },
  plugins: [require("@tailwindcss/forms")],
};

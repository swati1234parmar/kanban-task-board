import {
  useEffect,
  useState,
} from "react";

import ThemeContext from "./ThemeContext";

function ThemeProvider({
  children,
}) {
  const [dark, setDark] =
    useState(() => {
      return (
        localStorage.getItem(
          "theme"
        ) === "dark"
      );
    });

  useEffect(() => {
    document.body.classList.toggle(
      "dark",
      dark
    );

    localStorage.setItem(
      "theme",

      dark
        ? "dark"
        : "light"
    );
  }, [dark]);

  return (
    <ThemeContext.Provider
      value={{
        dark,
        setDark,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;
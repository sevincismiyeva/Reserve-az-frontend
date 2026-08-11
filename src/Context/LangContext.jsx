import  { createContext, useEffect, useState } from "react";
import i18n from "../i18n";

export const LangContext = createContext();

const LangProvider = ({ children }) => {
  const storedLang = localStorage.getItem("lang");
  const initialLang = storedLang ? storedLang : "az";

  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    i18n.changeLanguage(lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  const langSwitcher = () => {
    setLang((prev) => (prev === "az" ? "en" : "az"));
  };

  const data = { lang, setLang, langSwitcher };

  return <LangContext.Provider value={data}>{children}</LangContext.Provider>;
};

export default LangProvider;

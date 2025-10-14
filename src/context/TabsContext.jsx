// context/TabsContext.jsx
import { createContext, useContext, useState } from "react";

export const TabsContext = createContext(null);

export const TabsProvider = ({ children }) => {
  const [tabs, setTabs] = useState({}); // objeto: { [id_carteira]: Window }
  return (
    <TabsContext.Provider value={{ tabs, setTabs }}>
      {children}
    </TabsContext.Provider>
  );
};

export const useTabsContext = () => {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error("useTabsContext precisa estar dentro de <TabsProvider>");
  return ctx;
};

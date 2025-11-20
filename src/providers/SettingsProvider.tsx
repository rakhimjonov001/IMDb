import { createContext, useContext } from "react";

const settingsCTX = createContext<any>(null);

interface Props {
  children: React.ReactNode;
}

const SettingsProvider: React.FC<Props> = ({ children }) => {
  return (
    <settingsCTX.Provider value={{}}>
      {children}
    </settingsCTX.Provider>
  );
};

export function useSettings() {
  const context = useContext(settingsCTX);

  if (!context) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }

  return context;
}

export default SettingsProvider;

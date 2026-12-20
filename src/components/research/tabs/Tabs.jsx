import { useState } from "react";
import { TabsContext } from "./TabsContext";

export default function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue);
  return (
    <TabsContext.Provider value={{ active, setActive }}>
      <div data-slot="tabs" className="flex flex-col gap-2">
        {children}
      </div>
    </TabsContext.Provider>
  );
}

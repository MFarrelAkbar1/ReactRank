import { useState } from "react";
import "./styles.css";

export const TABS = [
  { id: "home", label: "Home", content: "Welcome to the home page." },
  { id: "profile", label: "Profile", content: "This is your profile." },
  { id: "settings", label: "Settings", content: "Change your settings here." },
];

export default function App() {
  const [activeId, setActiveId] = useState(TABS[0].id);
  const active = TABS.find((tab) => tab.id === activeId);

  return (
    <div className="tabs">
      <div className="tab-list" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            className="tab"
            data-testid="tab"
            aria-selected={tab.id === activeId}
            onClick={() => setActiveId(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="panel" role="tabpanel" data-testid="tab-panel">
        {active.content}
      </div>
    </div>
  );
}

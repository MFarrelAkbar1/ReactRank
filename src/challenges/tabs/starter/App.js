import "./styles.css";

export const TABS = [
  { id: "home", label: "Home", content: "Welcome to the home page." },
  { id: "profile", label: "Profile", content: "This is your profile." },
  { id: "settings", label: "Settings", content: "Change your settings here." },
];

export default function App() {
  // TODO: remember which tab is active (the first one at the start)
  // TODO: set aria-selected on each tab button
  // TODO: only show the content of the active tab

  return (
    <div className="tabs">
      <div className="tab-list" role="tablist">
        {TABS.map((tab) => (
          <button key={tab.id} role="tab" className="tab" data-testid="tab">
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}

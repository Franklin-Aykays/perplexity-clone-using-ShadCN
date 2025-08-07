import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import SidebarPanel from "@/components/SidebarPanel";
import MainPanel from "@/components/MainPanel";
import "./App.css";

const App: React.FC = () => {
  const [hovered, setHovered] = useState<string | null>(null);
  const [panelActive, setPanelActive] = useState(false);
  const hoverTimeout = React.useRef<NodeJS.Timeout | null>(null);

  // Handles mouse leave with a delay for smoothness
  const handleSidebarLeave = () => {
    hoverTimeout.current = setTimeout(() => setHovered(null), 120);
  };
  const handlePanelEnter = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setPanelActive(true);
  };
  const handlePanelLeave = () => {
    setPanelActive(false);
    setHovered(null);
  };

  return (
    <div className="fixed inset-0 flex h-full w-full bg-black overflow-hidden">
      {/* Sidebar */}
      <div className="relative z-30" onMouseLeave={handleSidebarLeave}>
        <Sidebar hovered={hovered} setHovered={setHovered} />
        <div
          onMouseEnter={handlePanelEnter}
          onMouseLeave={handlePanelLeave}
          style={{ pointerEvents: hovered ? 'auto' : 'none' }}
        >
          <SidebarPanel hovered={hovered && (panelActive || hovered) ? hovered : null} />
        </div>
      </div>
      {/* Main Panel */}
      <div className="flex-1 flex flex-col">
        <MainPanel />
      </div>
    </div>
  );
};

export default App;

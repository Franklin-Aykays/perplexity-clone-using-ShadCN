import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Home, Globe, Grid, ArrowUpRight, Download, Plus, User } from "@/components/ui/lucide-react";
import SidebarPanel from "./SidebarPanel";

const SIDEBAR_BUTTONS = [
  { key: "home", icon: <Home size={20} />, label: "Home" },
  { key: "discover", icon: <Globe size={20} />, label: "Discover" },
  { key: "spaces", icon: <Grid size={20} />, label: "Spaces" },
];

const BOTTOM_BUTTONS = [
  { key: "account", icon: <User size={20} />, label: "F" },
  { key: "upgrade", icon: <ArrowUpRight size={20} />, label: "Upgrade" },
  { key: "install", icon: <Download size={20} />, label: "Install" },
];

const Sidebar: React.FC<{ hovered: string|null, setHovered: (s: string|null) => void }> = ({ hovered, setHovered }) => {
  return (
    <aside className="flex flex-col justify-between h-screen w-16 bg-black border-r border-zinc-800 py-6">
      {/* Logo */}
      <div className="mb-6">
        <span className="text-3xl font-bold text-white">P</span>
      </div>
      {/* Main sidebar buttons */}
      <div className="flex flex-col items-center space-y-4">
        {SIDEBAR_BUTTONS.map(btn => (
          <Button
            key={btn.key}
            variant="ghost"
            size="lg"
            className={`flex flex-col items-center space-y-2 py-2 px-4 rounded-full hover:bg-zinc-800 transition duration-200 ${hovered === btn.key ? "bg-zinc-800" : ""}`}
            aria-label={btn.label}
            onMouseEnter={() => setHovered(btn.key)}
          >
            {btn.icon}
            <span className="text-sm text-white">{btn.label}</span>
          </Button>
        ))}
      </div>
      {/* Add button */}
      <Button variant="ghost" size="icon" className="mb-4 self-center" aria-label="Add">
        <Plus size={20} />
      </Button>
      {/* Bottom buttons */}
      <div className="flex flex-col items-center space-y-2">
        {BOTTOM_BUTTONS.map(btn => (
          <Button
            key={btn.key}
            variant="ghost"
            size="icon"
            className={btn.key === "account" ? "rounded-full bg-zinc-800 text-white w-10 h-10" : "rounded-full hover:bg-zinc-800"}
            aria-label={btn.label}
            onMouseEnter={() => setHovered(btn.key)}
          >
            {btn.key === "account" ? (
              <span className="font-bold text-lg">F</span>
            ) : (
              btn.icon
            )}
          </Button>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;

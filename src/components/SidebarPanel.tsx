import React from "react";
import { Search, Globe, Grid, Star, DollarSign, Book, Plus, User, Sparkle, Trophy, Flask, Palette, Football, Tv2 } from "@/components/ui/lucide-react";

const PANEL_CONFIG: Record<string, React.ReactNode> = {
  home: (
    <div className="pt-6 px-6 w-[280px]">
      <div className="flex items-center gap-2 text-lg font-bold text-white mb-2">
        <Search size={20} /> Home
        <span className="flex-1 border-b border-zinc-700 ml-2"></span>
      </div>
      <div className="flex flex-col gap-1 mb-2">
        <SidebarPanelItem icon={<DollarSign size={18} />} text="Finance" />
        <SidebarPanelItem icon={<Globe size={18} />} text="Travel" />
        <SidebarPanelItem icon={<Book size={18} />} text="Academic" />
      </div>
      <div className="border-b border-zinc-700 my-2"></div>
      <div className="text-zinc-400 text-xs font-semibold mb-1">Library</div>
      <SidebarPanelItem icon={<Plus size={16} />} text="Create a Thread" subtle />
    </div>
  ),
  discover: (
    <div className="pt-6 px-6 w-[280px]">
      <div className="flex items-center gap-2 text-lg font-bold text-white mb-2">
        <Globe size={20} /> Discover
        <span className="flex-1 border-b border-zinc-700 ml-2"></span>
      </div>
      <div className="text-zinc-400 text-xs font-semibold mb-1">Topics</div>
      <div className="flex flex-col gap-1 mb-2">
        <SidebarPanelItem icon={<Sparkle size={18} />} text="For You" />
        <SidebarPanelItem icon={<Star size={18} />} text="Top" />
        <SidebarPanelItem icon={<Flask size={18} />} text="Tech & Science" />
        <SidebarPanelItem icon={<DollarSign size={18} />} text="Finance" />
        <SidebarPanelItem icon={<Palette size={18} />} text="Arts & Culture" />
        <SidebarPanelItem icon={<Football size={18} />} text="Sports" />
        <SidebarPanelItem icon={<Tv2 size={18} />} text="Entertainment" />
      </div>
    </div>
  ),
  spaces: (
    <div className="pt-6 px-6 w-[280px]">
      <div className="flex items-center gap-2 text-lg font-bold text-white mb-2">
        <Grid size={20} /> Spaces
        <span className="flex-1 border-b border-zinc-700 ml-2"></span>
      </div>
      <SidebarPanelItem icon={<User size={18} />} text="Welcome" />
      <SidebarPanelItem icon={<Plus size={16} />} text="Create a Space" subtle />
    </div>
  ),
};

function SidebarPanelItem({ icon, text, subtle = false }: { icon: React.ReactNode; text: string; subtle?: boolean }) {
  return (
    <div className={`flex items-center gap-2 px-2 py-2 rounded-lg cursor-pointer transition-colors ${subtle ? "text-zinc-400 hover:bg-zinc-800" : "text-white hover:bg-zinc-800"}`}>
      <span>{icon}</span>
      <span className="text-sm font-medium">{text}</span>
    </div>
  );
}

const SidebarPanel: React.FC<{ hovered: string | null }> = ({ hovered }) => {
  let panelContent = null;
  if (!hovered || hovered === "home" || hovered === "account" || hovered === "upgrade" || hovered === "install") {
    panelContent = PANEL_CONFIG.home;
  } else if (hovered === "discover") {
    panelContent = PANEL_CONFIG.discover;
  } else if (hovered === "spaces") {
    panelContent = PANEL_CONFIG.spaces;
  }
  return (
    <div
      className={`absolute left-20 top-0 h-full z-40 transition-all duration-300 ${hovered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 pointer-events-none"}`}
      style={{ width: 280, background: "#23262b", borderRight: "1px solid #23262b", boxShadow: "4px 0 24px 0 rgba(0,0,0,0.12)" }}
    >
      {panelContent}
    </div>
  );
};

export default SidebarPanel;

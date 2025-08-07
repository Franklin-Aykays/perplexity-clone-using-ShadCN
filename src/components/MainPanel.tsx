import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Search,
  Shuffle,
  Mic,
  Settings,
  Globe,
  User,
  Grid,
  ArrowUpRight,
  PaperPlane,
} from "@/components/ui/lucide-react";

const SUGGESTIONS = [
  { label: "Troubleshoot", icon: <Search size={16} /> },
  { label: "Perplexity 101", icon: <User size={16} /> },
  { label: "Analyze", icon: <Grid size={16} /> },
  { label: "Sports", icon: <Globe size={16} /> },
  { label: "Recommend", icon: <Shuffle size={16} /> },
];

const MODES = [
  { label: "Search", icon: <Search size={16} /> },
  { label: "Q&A", icon: <User size={16} /> },
  { label: "Thread", icon: <Grid size={16} /> },
];

const MainPanel: React.FC = () => {
  const [selectedMode, setSelectedMode] = useState("Search");
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-zinc-950 h-full relative">
      <div className="w-full max-w-xl flex flex-col items-center">
        <h1 className="text-7xl font-extrabold text-white mb-10 mt-20 tracking-tight">perplexity</h1>
        {/* Prompt Input Area */}
        <div className="relative w-full mb-4">
          <div className="flex items-center bg-zinc-900 rounded-2xl px-2 py-1 shadow-lg">
            {/* Left icon */}
            <span className="text-zinc-400 pl-2 pr-1">
              <Search size={22} />
            </span>
            {/* Input */}
            <Input
  className="flex-1 bg-transparent border-none text-white text-base focus:ring-0 px-2 py-4 placeholder:text-zinc-400"
  placeholder="Ask anything or @mention a Space"
/>
{/* Button icon inside input */}
<Button
  variant="ghost"
  size="icon"
  className="text-zinc-400 absolute right-16 top-1/2 -translate-y-1/2"
  aria-label="Search"
>
  <Search size={20} />
</Button>
            {/* Icon row */}
            <div className="flex items-center gap-1 pr-2">
              <Button variant="ghost" size="icon" className="text-zinc-400"><Globe size={18} /></Button>
              <Button variant="ghost" size="icon" className="text-zinc-400"><Shuffle size={18} /></Button>
              <Button variant="ghost" size="icon" className="text-zinc-400"><Mic size={18} /></Button>
              <Button variant="ghost" size="icon" className="text-zinc-400"><Settings size={18} /></Button>
              {/* Send button */}
              <Button variant="outline" size="icon" className="bg-cyan-500 hover:bg-cyan-600 text-white ml-2 flex items-center gap-1">
  <span role="img" aria-label="send">🚀</span>
  <PaperPlane size={18} />
  <ArrowUpRight size={20} />
</Button>
            </div>
          </div>
        </div>
        {/* Modes below input */}
        <div className="flex flex-row gap-2 mb-6">
          {MODES.map((mode) => (
            <Button
              key={mode.label}
              variant={selectedMode === mode.label ? "default" : "ghost"}
              size="sm"
              className={`rounded-full px-4 py-1 border-zinc-700 ${selectedMode === mode.label ? "bg-zinc-800 text-white" : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800"}`}
              onClick={() => setSelectedMode(mode.label)}
            >
              <span className="mr-1">{mode.icon}</span> {mode.label}
            </Button>
          ))}
        </div>
        {/* Tag Suggestions */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {SUGGESTIONS.map((tag) => (
            <Button
              key={tag.label}
              variant="outline"
              size="sm"
              className="rounded-full px-4 py-1 border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800 flex items-center gap-1 shadow"
            >
              <span>{tag.icon}</span>
              {tag.label}
            </Button>
          ))}
        </div>
      </div>
    </main>
  );
};

export default MainPanel;

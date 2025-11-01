import React from "react";
import {
  FaBrain,
  FaCode,
  FaLightbulb,
  FaRunning,
  FaClipboardList,
  FaUserEdit,
  FaHeart,
  FaHandsHelping,
  FaGamepad,
  FaChartLine,
  FaChartBar,
} from "react-icons/fa";

interface SkillCardProps {
  title: string;
  description: string;
  iconType: string;
}

const getIcon = (iconType: string) => {
  switch (iconType.toLowerCase()) {
    case "logical": return FaBrain;
    case "programming": return FaCode;
    case "problem": return FaLightbulb;
    case "kinesthetics": return FaRunning;
    case "critical": return FaClipboardList;
    case "adaptability": return FaUserEdit;
    case "flexibility": return FaHeart;
    case "emotional": return FaHandsHelping;
    case "gaming": return FaGamepad;
    case "daytrader": return FaChartLine;
    case "marketing": return FaChartBar;
    default: return FaCode;
  }
};

const skillColors: Record<string, string> = {
  logical: "#3B82F6",      // blue
  programming: "#EF4444",  // red
  problem: "#10B981",      // green
  kinesthetics: "#6B7280", // gray
  critical: "#F59E0B",     // yellow
  adaptability: "#F97316", // orange
  flexibility: "#2563EB",  // bright blue
  emotional: "#DC2626",    // deep red
  gaming: "#6B7280",       // gray
  daytrader: "#E11D48",    // pink/red
  marketing: "#EAB308",    // yellow-gold
};

const SkillCard: React.FC<SkillCardProps> = ({ title, description, iconType }) => {
  const IconComponent = getIcon(iconType);
  const bgColor = skillColors[iconType.toLowerCase()] || "#374151";

  return (
    <div
      className="p-4 rounded-lg shadow-lg text-white h-full transition-transform hover:scale-[1.03] hover:shadow-xl"
      style={{
        backgroundColor: bgColor,
        boxShadow: `0 4px 15px 0 ${bgColor}50`,
      }}
    >
      <div className="flex items-center mb-3">
        <IconComponent className="w-6 h-6 mr-3" />
        <h3 className="text-lg font-bold">{title}</h3>
      </div>
      <p className="text-sm opacity-90">{description}</p>
    </div>
  );
};

export default SkillCard;

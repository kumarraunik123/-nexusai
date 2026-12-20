
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  Brain,
  FolderKanban,
  Settings,
  HelpCircle,
  Sparkles,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "AI Assistant", path: "/assistant", icon: MessageSquare },
  { name: "AI Models", path: "/models", icon: Brain },
  { name: "Projects", path: "/projects", icon: FolderKanban },
];

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-[#111827] border-r border-gray-800 p-5 flex flex-col shrink-0">
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-violet-600 p-2 rounded-xl">
          <Sparkles size={22} />
        </div>
        <h1 className="text-xl font-bold">NexusAI</h1>
      </div>

      <p className="text-xs text-gray-500 uppercase mb-4">
        Workspace
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `w-full flex items-center gap-3 p-3 rounded-xl text-sm transition ${
                  isActive
                    ? "bg-violet-600 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto space-y-2">
        <button className="w-full flex items-center gap-3 p-3 text-gray-400 hover:text-white">
          <HelpCircle size={19} />
          Help Center
        </button>

        <NavLink
          to="/settings"
          className="w-full flex items-center gap-3 p-3 text-gray-400 hover:text-white"
        >
          <Settings size={19} />
          Settings
        </NavLink>

        <div className="border-t border-gray-800 pt-5 mt-5">
          <p className="font-semibold text-sm">NexusAI User</p>
          <p className="text-xs text-gray-500">Free Plan</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;  

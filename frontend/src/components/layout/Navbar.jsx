
import { Search, Bell, Plus } from "lucide-react";

function Navbar() {
  return (
    <header className="h-20 border-b border-gray-800 flex items-center justify-between px-8">
      <div>
        <h2 className="text-xl font-semibold">Dashboard</h2>
        <p className="text-sm text-gray-500">
          Welcome back to NexusAI
        </p>
      </div>

      <div className="flex items-center gap-5">
        <Search className="text-gray-400" size={20} />
        <Bell className="text-gray-400" size={20} />

        <button className="bg-violet-600 hover:bg-violet-700 px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
          <Plus size={17} />
          New Project
        </button>
      </div>
    </header>
  );
}

export default Navbar;   

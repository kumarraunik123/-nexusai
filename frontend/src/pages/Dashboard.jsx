
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import {
  Bot,
  FolderKanban,
  MessageSquare,
  Zap,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const stats = [
  {
    title: "AI Requests",
    value: "12,840",
    change: "+18.2%",
    icon: Bot,
  },
  {
    title: "Active Projects",
    value: "24",
    change: "+12.5%",
    icon: FolderKanban,
  },
  {
    title: "Conversations",
    value: "1,284",
    change: "+24.8%",
    icon: MessageSquare,
  },
  {
    title: "AI Credits Used",
    value: "8,450",
    change: "+8.4%",
    icon: Zap,
  },
];

function Dashboard() {
  return (
    <div className="flex min-h-screen bg-[#0b1020]">
      <Sidebar />

      <main className="flex-1 min-w-0">
        <Navbar />

        <div className="p-8 space-y-8">

          <section>
            <h1 className="text-3xl font-bold">
              Overview Dashboard
            </h1>
            <p className="text-gray-400 mt-2">
              Monitor your AI workspace and productivity.
            </p>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="bg-[#111827] border border-gray-800 rounded-2xl p-6"
                >
                  <div className="flex justify-between items-center">
                    <div className="p-3 rounded-xl bg-violet-500/10 text-violet-400">
                      <Icon size={22} />
                    </div>
                    <span className="text-green-400 text-sm">
                      {stat.change}
                    </span>
                  </div>

                  <h2 className="text-gray-400 text-sm mt-5">
                    {stat.title}
                  </h2>

                  <p className="text-3xl font-bold mt-2">
                    {stat.value}
                  </p>
                </div>
              );
            })}
          </section>

          <section className="bg-gradient-to-r from-violet-700 to-indigo-700 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles size={25} />
              <span className="font-semibold">NexusAI Intelligence</span>
            </div>

            <h2 className="text-2xl font-bold">
              Your AI workspace is ready.
            </h2>

            <p className="text-violet-100 mt-2 max-w-xl">
              Explore intelligent AI tools, manage projects,
              and improve your productivity with NexusAI.
            </p>

            <button className="mt-6 bg-white text-violet-700 px-5 py-3 rounded-xl font-semibold flex items-center gap-2">
              Explore AI Tools
              <ArrowUpRight size={18} />
            </button>
          </section>

        </div>
      </main>
    </div>
  );
}

export default Dashboard;  

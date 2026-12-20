
import { useState } from "react";
import {
  FolderKanban,
  Plus,
  Search,
  MoreVertical,
  Clock,
  CheckCircle,
  Activity,
} from "lucide-react";

import MainLayout from "../components/layout/MainLayout";

const initialProjects = [
  {
    id: 1,
    name: "AI Chatbot",
    description: "Intelligent conversational AI application.",
    status: "Active",
    progress: 75,
    updated: "Today",
  },
  {
    id: 2,
    name: "AI Image Generator",
    description: "AI-powered image generation platform.",
    status: "In Progress",
    progress: 45,
    updated: "Yesterday",
  },
  {
    id: 3,
    name: "Data Analytics AI",
    description: "Intelligent data analysis and reporting.",
    status: "Completed",
    progress: 100,
    updated: "2 days ago",
  },
];

function Projects() {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");

  const addProject = () => {
    const name = window.prompt("Enter project name:");

    if (!name?.trim()) return;

    setProjects((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: name.trim(),
        description: "New AI project.",
        status: "Active",
        progress: 0,
        updated: "Just now",
      },
    ]);
  };

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="space-y-8">

        <div className="flex flex-wrap justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">My Projects</h1>
            <p className="text-gray-400 mt-2">
              Manage and monitor your AI projects.
            </p>
          </div>

          <button
            onClick={addProject}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 px-5 py-3 rounded-xl"
          >
            <Plus size={18} />
            Create Project
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <StatCard
            title="Total Projects"
            value={projects.length}
            icon={FolderKanban}
          />

          <StatCard
            title="Active Projects"
            value={projects.filter((p) => p.status === "Active").length}
            icon={Activity}
          />

          <StatCard
            title="Completed"
            value={projects.filter((p) => p.status === "Completed").length}
            icon={CheckCircle}
          />
        </div>

        <div className="relative max-w-md">
          <Search
            className="absolute left-4 top-3.5 text-gray-500"
            size={18}
          />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search projects..."
            className="w-full bg-[#111827] border border-gray-800 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-violet-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-[#111827] border border-gray-800 rounded-2xl p-6"
            >
              <div className="flex justify-between items-center">
                <div className="bg-violet-500/10 text-violet-400 p-3 rounded-xl">
                  <FolderKanban size={24} />
                </div>

                <MoreVertical className="text-gray-500" size={20} />
              </div>

              <h2 className="text-xl font-semibold mt-5">
                {project.name}
              </h2>

              <p className="text-gray-400 text-sm mt-2">
                {project.description}
              </p>

              <div className="flex justify-between mt-6 text-sm">
                <span className="text-gray-400">Progress</span>
                <span>{project.progress}%</span>
              </div>

              <div className="w-full bg-gray-800 h-2 rounded-full mt-2">
                <div
                  className="bg-violet-500 h-2 rounded-full"
                  style={{ width: `${project.progress}%` }}
                />
              </div>

              <div className="flex justify-between items-center mt-6">
                <span className="text-xs text-violet-400">
                  {project.status}
                </span>

                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <Clock size={13} />
                  {project.updated}
                </span>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="text-gray-400 text-center py-10">
            No projects found.
          </p>
        )}

      </div>
    </MainLayout>
  );
}

function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
      <div className="flex justify-between items-center">
        <p className="text-gray-400 text-sm">{title}</p>
        <Icon className="text-violet-400" size={22} />
      </div>

      <h2 className="text-3xl font-bold mt-4">{value}</h2>
    </div>
  );
}

export default Projects; 

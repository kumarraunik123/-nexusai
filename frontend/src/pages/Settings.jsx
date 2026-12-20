
import { useState } from "react";
import {
  User,
  Bell,
  Palette,
  Shield,
  Save,
} from "lucide-react";

import MainLayout from "../components/layout/MainLayout";

function Settings() {
  const [profile, setProfile] = useState({
    name: "NexusAI User",
    email: "user@nexusai.com",
  });

  const [preferences, setPreferences] = useState({
    theme: "Dark",
    emailNotifications: true,
    productUpdates: false,
  });

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    console.log({ profile, preferences });
    setSaved(true);
  };

  return (
    <MainLayout>
      <div className="max-w-4xl space-y-8">

        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-gray-400 mt-2">
            Manage your account and application preferences.
          </p>
        </div>

        {/* Profile Settings */}
        <section className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <User className="text-violet-400" size={23} />
            <h2 className="text-xl font-semibold">Profile Information</h2>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Full Name
              </label>

              <input
                value={profile.name}
                onChange={(e) => {
                  setProfile({ ...profile, name: e.target.value });
                  setSaved(false);
                }}
                className="w-full bg-[#0b1020] border border-gray-700 rounded-xl p-3 outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={profile.email}
                onChange={(e) => {
                  setProfile({ ...profile, email: e.target.value });
                  setSaved(false);
                }}
                className="w-full bg-[#0b1020] border border-gray-700 rounded-xl p-3 outline-none focus:border-violet-500"
              />
            </div>
          </div>
        </section>

        {/* Appearance */}
        <section className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Palette className="text-violet-400" size={23} />
            <h2 className="text-xl font-semibold">Appearance</h2>
          </div>

          <label className="block text-sm text-gray-400 mb-2">
            Select Theme
          </label>

          <select
            value={preferences.theme}
            onChange={(e) => {
              setPreferences({
                ...preferences,
                theme: e.target.value,
              });
              setSaved(false);
            }}
            className="w-full bg-[#0b1020] border border-gray-700 rounded-xl p-3 outline-none"
          >
            <option value="Dark">Dark</option>
            <option value="Light">Light</option>
            <option value="System">System Default</option>
          </select>
        </section>

        {/* Notifications */}
        <section className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="text-violet-400" size={23} />
            <h2 className="text-xl font-semibold">Notifications</h2>
          </div>

          <div className="space-y-5">
            <label className="flex justify-between items-center gap-4">
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-sm text-gray-500">
                  Receive account notifications through email.
                </p>
              </div>

              <input
                type="checkbox"
                checked={preferences.emailNotifications}
                onChange={(e) => {
                  setPreferences({
                    ...preferences,
                    emailNotifications: e.target.checked,
                  });
                  setSaved(false);
                }}
                className="w-5 h-5 accent-violet-600"
              />
            </label>

            <label className="flex justify-between items-center gap-4">
              <div>
                <p className="font-medium">Product Updates</p>
                <p className="text-sm text-gray-500">
                  Receive updates about new NexusAI features.
                </p>
              </div>

              <input
                type="checkbox"
                checked={preferences.productUpdates}
                onChange={(e) => {
                  setPreferences({
                    ...preferences,
                    productUpdates: e.target.checked,
                  });
                  setSaved(false);
                }}
                className="w-5 h-5 accent-violet-600"
              />
            </label>
          </div>
        </section>

        {/* Security */}
        <section className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <Shield className="text-violet-400" size={23} />
            <h2 className="text-xl font-semibold">Security</h2>
          </div>

          <p className="text-sm text-gray-400">
            Password management and account security will be
            connected to the backend authentication system later.
          </p>
        </section>

        {/* Save */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-xl font-medium"
          >
            <Save size={18} />
            Save Settings
          </button>

          {saved && (
            <span className="text-green-400 text-sm">
              Settings saved in this session.
            </span>
          )}
        </div>

      </div>
    </MainLayout>
  );
}

export default Settings;  

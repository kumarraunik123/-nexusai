
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

function Register() {
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password.length < 8) {
      alert("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    alert("Registration API will be connected in the backend phase.");
  };

  return (
    <div className="min-h-screen bg-[#0b1020] flex items-center justify-center p-5 text-white">
      <div className="w-full max-w-md bg-[#111827] border border-gray-800 rounded-2xl p-8">

        <div className="flex justify-center items-center gap-3 mb-7">
          <div className="bg-violet-600 p-3 rounded-xl">
            <Sparkles size={25} />
          </div>
          <h1 className="text-2xl font-bold">NexusAI</h1>
        </div>

        <h2 className="text-2xl font-bold text-center">
          Create Account
        </h2>

        <p className="text-gray-400 text-center mt-2 mb-7">
          Join NexusAI and explore intelligent tools.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Full Name
            </label>

            <div className="flex items-center bg-[#0b1020] border border-gray-700 rounded-xl px-3">
              <User size={18} className="text-gray-500" />

              <input
                type="text"
                required
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Your name"
                className="w-full bg-transparent p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Email Address
            </label>

            <div className="flex items-center bg-[#0b1020] border border-gray-700 rounded-xl px-3">
              <Mail size={18} className="text-gray-500" />

              <input
                type="email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="you@example.com"
                className="w-full bg-transparent p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Password
            </label>

            <div className="flex items-center bg-[#0b1020] border border-gray-700 rounded-xl px-3">
              <Lock size={18} className="text-gray-500" />

              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                placeholder="Minimum 8 characters"
                className="w-full bg-transparent p-3 outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
                className="text-gray-400"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Confirm Password
            </label>

            <input
              type="password"
              required
              value={form.confirmPassword}
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
              placeholder="Confirm your password"
              className="w-full bg-[#0b1020] border border-gray-700 rounded-xl p-3 outline-none focus:border-violet-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-violet-600 hover:bg-violet-700 p-3 rounded-xl font-semibold"
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-sm text-gray-400 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-violet-400 font-semibold">
            Sign In
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;  


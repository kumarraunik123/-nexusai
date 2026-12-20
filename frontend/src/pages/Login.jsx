
import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Sparkles, Mail, Lock } from "lucide-react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Please fill in all fields.");
      return;
    }

    alert("Login API will be connected in the backend phase.");
  };

  return (
    <div className="min-h-screen bg-[#0b1020] flex items-center justify-center p-5 text-white">
      <div className="w-full max-w-md bg-[#111827] border border-gray-800 rounded-2xl p-8">

        <div className="flex justify-center items-center gap-3 mb-8">
          <div className="bg-violet-600 p-3 rounded-xl">
            <Sparkles size={25} />
          </div>
          <h1 className="text-2xl font-bold">NexusAI</h1>
        </div>

        <h2 className="text-2xl font-bold text-center">
          Welcome Back
        </h2>

        <p className="text-gray-400 text-center mt-2 mb-8">
          Sign in to continue to NexusAI.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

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
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                placeholder="Enter your password"
                className="w-full bg-transparent p-3 outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-violet-600 hover:bg-violet-700 p-3 rounded-xl font-semibold"
          >
            Sign In
          </button>

        </form>

        <p className="text-center text-sm text-gray-400 mt-6">
          Don't have an account?{" "}
          <Link to="/register" className="text-violet-400 font-semibold">
            Create Account
          </Link>
        </p>

        <Link
          to="/"
          className="block text-center text-sm text-gray-500 mt-5 hover:text-white"
        >
          Back to Dashboard
        </Link>

      </div>
    </div>
  );
}

export default Login;  

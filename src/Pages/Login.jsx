import { useState } from "react";
import Toast from "../Components/Toast";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, LogIn } from "lucide-react";

export default function Login({ setIsAuthenticated }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(null);
  const navigate = useNavigate();

  const showNotification = (message, type = "success") => {
    setShowToast({ message, type });
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const currentUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (currentUser) {
      setIsAuthenticated(true);
      localStorage.setItem("isAuthenticated", true);
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
      setLoading(false);
      showNotification("Login successful!", "success");
      navigate("/account");
    } else {
      showNotification("Invalid email or password", "error");
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 p-4 sm:p-6 relative font-sans">
        <form
          className="bg-gray-800 p-8 rounded-xl shadow-2xl w-full max-w-md space-y-6 border border-gray-700 transition-shadow hover:shadow-green-500/30"
          onSubmit={handleLogin}
        >
          <h2 className="text-3xl font-extrabold text-center text-green-400 tracking-wider">
            Sign In
          </h2>

          <div className="space-y-4">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-gray-700 text-gray-200 border border-gray-600 rounded-lg placeholder-gray-400 focus:ring-green-400 focus:border-green-400 transition"
              required
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 bg-gray-700 text-gray-200 border border-gray-600 rounded-lg placeholder-gray-400 focus:ring-green-400 focus:border-green-400 transition"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 px-4 text-gray-400 hover:text-green-400 transition"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition duration-300 flex items-center justify-center shadow-lg shadow-green-600/20 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? (
              <svg
                className="animate-spin h-5 w-5 mr-3 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.963 7.963 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            ) : (
              <>
                <LogIn className="w-5 h-5 mr-2" />
                Login
              </>
            )}
          </button>

          <p className="text-center text-gray-400 pt-2">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-green-400 font-medium hover:text-green-300 hover:underline transition"
            >
              Register New Account
            </Link>
          </p>
        </form>
      </div>
      <Toast
        message={showToast?.message}
        type={showToast?.type}
        onClose={() => setShowToast(null)}
      />
    </>
  );
}

import { useState } from "react";
import Toast from "../Components/Toast";
import { useNavigate, Link } from "react-router-dom";
import { UserPlus, Eye, EyeOff } from "lucide-react";

export default function CreateAccount() {
  const [bio, setBio] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [position, setPosition] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showToast, setShowToast] = useState(null);
  const navigate = useNavigate();

  const showNotification = (message, type = "success") => {
    setShowToast({ message, type });
    setTimeout(() => setShowToast(null), 3000);
  };

  //Handle account creation
  const handleRegister = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      showNotification("Passwords do not match.", "error");
      return;
    }

    // Using localStorage for mock registration storage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.some((user) => user.email === email)) {
      showNotification("An account with this email already exists.", "error");
      return;
    }

    // Create new user object that will be stored inside all users object and current user object.
    const newUser = {
      name,
      email,
      password,
      position,
      bio,
      dob: dateOfBirth,
      profilePicture: "https://placehold.co/150x150/0f172a/ffffff?text=New",
      coverPhoto: "https://placehold.co/800x200/475569/ffffff?text=New+Cover",
    };

    users.push(newUser);
    localStorage.setItem("isAuthenticated", true);
    localStorage.setItem("currentUser", JSON.stringify(newUser));
    localStorage.setItem("users", JSON.stringify(users));

    showNotification("Account created successfully!", "success");

    navigate("/account");
  };

  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-gray-900 p-4 font-sans">
        <form
          className="bg-gray-800 p-8 rounded-xl shadow-2xl w-full max-w-md space-y-4 border border-gray-700"
          onSubmit={handleRegister}
        >
          <h2 className="text-3xl font-extrabold text-center text-green-400 tracking-wider mb-6">
            Create Account
          </h2>

          <input
            type="text"
            placeholder="Full Name (Required)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 bg-gray-700 text-gray-200 border border-gray-600 rounded-lg placeholder-gray-400 focus:ring-green-400 focus:border-green-400 transition"
            required
          />

          <input
            type="email"
            placeholder="Email Address (Required)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 bg-gray-700 text-gray-200 border border-gray-600 rounded-lg placeholder-gray-400 focus:ring-green-400 focus:border-green-400 transition"
            required
          />

          <input
            type="date"
            placeholder="Date of Birth"
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            className="w-full p-3 bg-gray-700 text-gray-200 border border-gray-600 rounded-lg placeholder-gray-400 focus:ring-green-400 focus:border-green-400 transition"
            required
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password (Required)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-gray-700 text-gray-200 border border-gray-600 rounded-lg placeholder-gray-400 focus:ring-green-400 focus:border-green-400 transition"
              required
              minLength="6"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 px-4 text-gray-400 hover:text-green-400 transition"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Confirm Password (Required)"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`w-full p-3 bg-gray-700 text-gray-200 border rounded-lg placeholder-gray-400 focus:ring-green-400 focus:border-green-400 transition
                            ${
                              confirmPassword && password !== confirmPassword
                                ? "border-red-500"
                                : "border-gray-600"
                            }`}
              required
            />
            {confirmPassword && password !== confirmPassword && (
              <p className="text-red-400 text-xs mt-1 absolute -bottom-5 left-1">
                Passwords do not match.
              </p>
            )}
          </div>

          <div className="pt-4 space-y-4">
            <input
              type="text"
              placeholder="Position (e.g., Creative Manager) (Optional)"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className="w-full p-3 bg-gray-700 text-gray-200 border border-gray-600 rounded-lg placeholder-gray-400 focus:ring-green-400 focus:border-green-400 transition"
            />
            <textarea
              placeholder="Short Bio (Optional)"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-3 bg-gray-700 text-gray-200 border border-gray-600 rounded-lg placeholder-gray-400 focus:ring-green-400 focus:border-green-400 transition"
              rows="3"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3 mt-6 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition duration-300 flex items-center justify-center shadow-lg shadow-green-600/20"
          >
            <UserPlus className="w-5 h-5 mr-2" />
            Register Account
          </button>

          <p className="text-center text-gray-400 pt-2">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-green-400 font-medium hover:text-green-300 hover:underline transition"
            >
              Login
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

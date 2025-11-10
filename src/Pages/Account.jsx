import Toast from "../Components/Toast";
import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { LogOut, Pencil, Save, Upload } from "lucide-react";

// Default avatar and cover image
const DEFAULT_AVATAR = "https://placehold.co/150x150/0f172a/ffffff?text=U";
const DEFAULT_COVER =
  "https://placehold.co/800x200/475569/ffffff?text=Cover+Photo";

const ManageAccount = ({ setIsAuthenticated }) => {
  const [user, setUser] = useState({});
  const [profilePicture, setProfilePicture] = useState(DEFAULT_AVATAR);
  const [coverPhoto, setCoverPhoto] = useState(DEFAULT_COVER);
  const [isEditing, setIsEditing] = useState(false);
  const [showToast, setShowToast] = useState(null);
  const navigate = useNavigate();

  // Check if the user is authenticated or not
  useEffect(() => {
    const authenticated = localStorage.getItem("isAuthenticated");

    if (!authenticated || authenticated === "false") {
      return navigate("/login");
    } else {
      navigate("/account");
    }

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
      setUser(currentUser);
      setProfilePicture(currentUser.profilePicture || DEFAULT_AVATAR);
      setCoverPhoto(currentUser.coverPhoto || DEFAULT_COVER);
    }
  }, []);

  const showNotification = (message, type = "success") => {
    setShowToast({ message, type });
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("currentUser");
    setIsAuthenticated(false);
    if (typeof navigate === "function") {
      navigate("/login");
    } else {
      console.log("Logged out. Navigate function unavailable.");
    }
  };

  const updateUserInStorage = (updatedUser) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((u) =>
      u.email === updatedUser.email ? updatedUser : u
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
  };

  // handle user profile update
  const handleSave = () => {
    const updatedUser = { ...user, profilePicture, coverPhoto };
    setUser(updatedUser);
    updateUserInStorage(updatedUser);
    setIsEditing(false);
    showNotification("Profile updated successfully!", "success");
  };

  // handle the profile and cover image updates
  const handleMediaChange = (e, setMediaState) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Data = reader.result;
        setMediaState(base64Data);
        if (setMediaState === setProfilePicture) {
          setUser((prev) => ({ ...prev, profilePicture: base64Data }));
        } else {
          setUser((prev) => ({ ...prev, coverPhoto: base64Data }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // profile image and cover image editor section
  const ProfileImageEditor = ({ currentImage, label, handler }) => (
    <div
      className="relative w-32 h-32 mb-4 group cursor-pointer"
      onClick={() => document.getElementById(`file-input-${label}`).click()}
    >
      <img
        src={currentImage}
        alt={label}
        className="w-full h-full object-cover rounded-full border-4 border-white shadow-lg transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <div className="absolute inset-0 rounded-full bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Upload className="w-6 h-6 text-white" />
      </div>
      <input
        id={`file-input-${label}`}
        type="file"
        accept="image/*"
        onChange={handler}
        className="hidden"
      />
      <p className="text-xs text-gray-600 mt-2 text-center">{label}</p>
    </div>
  );

  // Right side of the profile edit section.
  const ProfileDetails = (
    <div className="flex flex-col items-center">
      <h1 className="text-3xl font-extrabold text-gray-800 wrap-break-word max-w-full">
        {user.name || "User Profile"}
      </h1>
      <p className="text-md font-medium text-blue-600 mb-4">
        {user.position || "No Position Set"}
      </p>
      <div className="w-full text-left p-4 bg-gray-50 rounded-xl shadow-inner">
        <h3 className="text-lg font-semibold text-gray-700 mb-2 border-b pb-1">
          About Me
        </h3>
        <p className="text-gray-600 text-sm mb-3 italic">
          {user.bio || "This user has not provided a biography yet."}
        </p>
        <div className="text-xs text-gray-500 pt-2 border-t mt-3">
          <span className="font-semibold">DOB:</span>{" "}
          {user.dob ? new Date(user.dob).toLocaleDateString() : "N/A"}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4 font-sans">
        <div
          className={`bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 ease-in-out 
            ${
              isEditing
                ? "w-full max-w-6xl flex flex-col md:flex-row h-full md:h-[600px]"
                : "w-full max-w-xl"
            }`}
        >
          <div
            className={`relative flex flex-col items-center p-6 transition-all duration-500 ease-in-out 
              ${
                isEditing
                  ? "md:w-1/3 bg-gray-50 border-r border-gray-200"
                  : "w-full"
              } md:order-1 order-2`}
          >
            <div
              className={`relative w-full overflow-hidden ${
                isEditing ? "h-40 mb-10" : "h-48"
              }`}
            >
              <img
                src={coverPhoto}
                alt="cover"
                className="w-full h-full object-cover transition-opacity duration-300"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = DEFAULT_COVER;
                }}
              />
              {isEditing && (
                <button
                  onClick={() =>
                    document.getElementById("cover-file-input").click()
                  }
                  className="absolute bottom-2 right-2 p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-75 transition"
                  title="Change Cover Photo"
                >
                  <Upload className="w-4 h-4" />
                </button>
              )}
              <input
                id="cover-file-input"
                type="file"
                accept="image/*"
                onChange={(e) => handleMediaChange(e, setCoverPhoto)}
                className="hidden"
              />
            </div>

            <div
              className={`relative ${
                isEditing ? "-mt-24 mb-6" : "-mt-24 mb-6"
              }`}
            >
              {isEditing ? (
                <ProfileImageEditor
                  currentImage={profilePicture}
                  label="Profile Image"
                  handler={(e) => handleMediaChange(e, setProfilePicture)}
                />
              ) : (
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl mx-auto">
                  <img
                    src={profilePicture}
                    alt="avatar"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = DEFAULT_AVATAR;
                    }}
                  />
                </div>
              )}
            </div>

            {!isEditing && ProfileDetails}

            <div
              className={`w-full ${
                isEditing ? "pt-6 border-t border-gray-200 mt-auto" : "pt-4"
              }`}
            >
              <button
                onClick={() => setIsEditing(!isEditing)}
                className={`w-full flex items-center justify-center py-3 px-6 rounded-xl font-semibold transition duration-300 shadow-md mb-3
                        ${
                          isEditing
                            ? "bg-gray-700 text-white hover:bg-gray-800"
                            : "bg-blue-600 text-white hover:bg-blue-700"
                        }`}
              >
                {isEditing ? (
                  <Pencil className="w-5 h-5 mr-2" />
                ) : (
                  <Pencil className="w-5 h-5 mr-2" />
                )}
                {isEditing ? "Cancel Edit" : "Edit Profile"}
              </button>

              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center py-3 px-6 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition duration-300 shadow-md"
              >
                <LogOut className="w-5 h-5 mr-2" />
                Logout
              </button>
            </div>
          </div>

          {isEditing && (
            <div className="p-8 md:w-2/3 md:order-2 order-1 overflow-y-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">
                Account Settings
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-gray-600"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={user.name || ""}
                    onChange={(e) => setUser({ ...user, name: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition"
                    placeholder="John Doe"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="position"
                    className="text-sm font-medium text-gray-600"
                  >
                    Job Title / Position
                  </label>
                  <input
                    id="position"
                    type="text"
                    value={user.position || ""}
                    onChange={(e) =>
                      setUser({ ...user, position: e.target.value })
                    }
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition"
                    placeholder="Software Engineer"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="dob"
                    className="text-sm font-medium text-gray-600"
                  >
                    Date of Birth
                  </label>
                  <input
                    id="dob"
                    type="date"
                    value={user.dob || ""}
                    onChange={(e) => setUser({ ...user, dob: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-gray-600"
                  >
                    Email (Read-Only)
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={user.email || "N/A"}
                    readOnly
                    className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="mt-6 space-y-1">
                <label
                  htmlFor="bio"
                  className="text-sm font-medium text-gray-600"
                >
                  Biography / Short Bio
                </label>
                <textarea
                  id="bio"
                  value={user.bio || ""}
                  onChange={(e) => setUser({ ...user, bio: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition"
                  placeholder="Tell us a little bit about yourself..."
                  rows="4"
                ></textarea>
              </div>

              <button
                onClick={handleSave}
                className="w-full py-3 mt-8 flex items-center justify-center bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition duration-300 shadow-lg"
              >
                <Save className="w-5 h-5 mr-2" />
                Save Changes
              </button>
            </div>
          )}
        </div>
      </div>

      <Toast
        message={showToast?.message}
        type={showToast?.type}
        onClose={() => setShowToast(null)}
      />
    </>
  );
};

export default ManageAccount;

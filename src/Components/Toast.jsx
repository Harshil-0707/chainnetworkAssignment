import { CheckCircle, XCircle } from "lucide-react";

// Toast - to show the user if they gave wrong credentials or not

// It will appear on the right bottom side of the screen.

const Toast = ({ message, type, onClose }) => (
  <div
    className={`fixed bottom-4 right-4 p-4 rounded-xl shadow-2xl text-white font-semibold z-50 transition-transform duration-300 transform ${
      message ? "translate-x-0" : "translate-x-[200%]"
    } 
        ${type === "success" ? "bg-green-600" : "bg-red-600"}`}
  >
    <div className="flex items-center">
      {type === "success" ? (
        <CheckCircle className="w-5 h-5 mr-2" />
      ) : (
        <XCircle className="w-5 h-5 mr-2" />
      )}
      {message}
    </div>
    <button
      onClick={onClose}
      className="absolute top-1 right-2 text-white opacity-70 hover:opacity-100"
    >
      &times;
    </button>
  </div>
);

export default Toast;

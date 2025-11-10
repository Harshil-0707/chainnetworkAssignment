import Login from "./Pages/Login";
import { useState, useEffect } from "react";
import ManageAccount from "./Pages/Account";
import CreateAccount from "./Pages/CreateAccount";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("isAuthenticated") === true;
    setIsAuthenticated(loggedInUser);
  }, []);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route
            path="/login"
            element={<Login setIsAuthenticated={setIsAuthenticated} />}
          />
          <Route
            path="/register"
            element={<CreateAccount setIsAuthenticated={setIsAuthenticated} />}
          />
          <Route
            path="/account"
            element={<ManageAccount setIsAuthenticated={setIsAuthenticated} />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

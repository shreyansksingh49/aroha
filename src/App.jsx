import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import ChatWidget from "./components/ChatWidget";

import Home from "./pages/Home";
import Pgs from "./pages/Pgs";
import PGDetails from "./pages/PGDetails";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import OwnerDashboard from "./pages/OwnerDashboard";
import Enquiries from "./pages/Enquiries";

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <div className="app">

                    <Navbar />

                    <Routes>

                        <Route path="/" element={<Home />} />

                        <Route path="/pgs" element={<Pgs />} />

                        <Route path="/pg/:id" element={<PGDetails />} />

                        <Route path="/login" element={<Login />} />

                        <Route path="/signup" element={<Signup />} />

                        <Route
                            path="/list-your-pg"
                            element={<OwnerDashboard />}
                        />

                        <Route
                            path="/owner-dashboard"
                            element={<OwnerDashboard />}
                        />

                        <Route
                            path="/enquiries"
                            element={<Enquiries />}
                        />

                    </Routes>

                    <ChatWidget />

                </div>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
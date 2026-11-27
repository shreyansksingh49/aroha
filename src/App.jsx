
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ChatWidget from "./components/ChatWidget";

import Home from "./pages/Home";
import Pgs from "./pages/Pgs";
import PGDetails from "./pages/PGDetails";

function App() {
    return (
        <BrowserRouter>
            <div className="app">

                <Navbar />

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/pgs" element={<Pgs />} />
                    <Route path="/pg/:id" element={<PGDetails />} />
                </Routes>

                <ChatWidget />

            </div>
        </BrowserRouter>
    );
}

export default App;

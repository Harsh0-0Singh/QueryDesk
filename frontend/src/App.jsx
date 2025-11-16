import Homepage from "../components/Homepage";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AuthForm from "../components/Auth";
import EmailDashboard from "../components/EmailDashboard";
import ProtectedRoute from "../components/ProtectedRoute";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/auth" element={<AuthForm />} />
          <Route path="/email" element={<ProtectedRoute><EmailDashboard/></ProtectedRoute>}/>
        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;

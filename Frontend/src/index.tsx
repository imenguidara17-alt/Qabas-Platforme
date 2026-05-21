import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LandingPage } from "./screens/LandingPage";
import { AboutUsPage } from "./screens/AboutUsPage";
import { ContactUsPage } from "./screens/ContactUsPage";
import { WhyChooseUsPage } from "./screens/WhyChooseUsPage";
import { ProgramsPage } from "./screens/ProgramsPage";
import { StorePage } from "./screens/StorePage";
import { SignUpPage } from "./screens/SignUpPage";
import { SignInPage } from "./screens/SignInPage";
import { AuthProvider } from "./context/AuthContext";
createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <AuthProvider>
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/contact" element={<ContactUsPage />} />
        <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/store" element={<StorePage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/signin" element={<SignInPage />} />
      </Routes>
    </Router>
    </AuthProvider>
  </StrictMode>,
);

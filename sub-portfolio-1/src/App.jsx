import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { MusicProvider } from "./context/MusicContext";
import { TransitionProvider } from "./context/TransitionContext";
import CustomCursor from "./components/CustomCursor";
import MusicPlayer from "./components/MusicPlayer";
import RouteMeta from "./components/RouteMeta";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ContactsPage from "./pages/ContactsPage";
import ProjectsPage from "./pages/ProjectsPage";
import StartProjectPage from "./pages/StartProjectPage";
import WorkPage from "./pages/WorkPage";

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <MusicProvider>
          <RouteMeta />
          <CustomCursor />
          <MusicPlayer />
          <TransitionProvider>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/index.html" element={<Navigate to="/" replace />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/about.html" element={<Navigate to="/about" replace />} />
              <Route path="/contacts" element={<ContactsPage />} />
              <Route path="/start-project" element={<StartProjectPage />} />
              <Route
                path="/contacts.html"
                element={<Navigate to="/contacts" replace />}
              />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/projects/:name" element={<ProjectsPage />} />
              <Route path="/projects.html" element={<ProjectsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </TransitionProvider>
        </MusicProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;

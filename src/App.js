import { Suspense, lazy } from "react";
import styled, { ThemeProvider } from "styled-components";
import { darkTheme } from "./utils/Themes";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { HelmetProvider } from "react-helmet-async";
import Home from "./pages/Home";
import ScrollToTop from "./components/ScrollToTop";

const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const AllProjects = lazy(() => import("./pages/AllProjects"));

const Body = styled.div`
  background-color: ${({ theme }) => theme.bg};
  width: 100%;
  min-height: 100vh;
  overflow-x: hidden;
  position: relative;
`;

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<AllProjects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider theme={darkTheme}>
        <BrowserRouter>
          <ScrollToTop />
          <Navbar />
          <Body>
            <Suspense fallback={null}>
              <AnimatedRoutes />
            </Suspense>
          </Body>
        </BrowserRouter>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;

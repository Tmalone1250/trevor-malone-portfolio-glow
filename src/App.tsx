import { useEffect, useRef } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Research from "./pages/Research";
import ResearchDetail from "./pages/ResearchDetail";
import Lab from "./pages/Lab";
import SystemsAdmin from "./pages/SystemsAdmin";
import SystemsAdminLabDetail from "./pages/SystemsAdminLabDetail";
import LabDetail from "./pages/LabDetail";
import Certifications from "./pages/Certifications";
import Articles from "./pages/Articles";
import ArticleDetail from "./pages/ArticleDetail";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const ROUTE_METADATA: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Trevor Malone — Building Intelligent Defensive Systems",
    description:
      "Software developer and corporate security professional pursuing network engineering, defensive artificial intelligence, and cybersecurity research.",
  },
  "/about": {
    title: "About — Trevor Malone",
    description:
      "Background, verified employment history, and technical capabilities in network engineering, defensive AI, and software development.",
  },
  "/projects": {
    title: "Projects — Trevor Malone",
    description:
      "Curated software, defensive AI, and historical blockchain engineering projects.",
  },
  "/research": {
    title: "Research — Trevor Malone",
    description:
      "Planned defensive AI and cybersecurity research initiatives and published technical findings.",
  },
  "/lab": {
    title: "Home Lab — Trevor Malone",
    description:
      "Network engineering home lab study covering routing, switching, network services, security, monitoring, and automation.",
  },
  "/systems-admin": {
    title: "Systems Administration — Trevor Malone",
    description: "CompTIA A+ preparation, Linux and Windows systems administration, and evidence-driven enterprise IT labs.",
  },
  "/certifications": {
    title: "Certifications — Trevor Malone",
    description:
      "Active registrations, owner-confirmed technical credentials, completed training, and ongoing certification preparation.",
  },
  "/articles": {
    title: "Technical Articles — Trevor Malone",
    description:
      "Technical writeups on network engineering, defensive cybersecurity, artificial intelligence, and secure software engineering.",
  },
  "/contact": {
    title: "Contact — Trevor Malone",
    description: "Static professional contact channels for Trevor Malone.",
  },
};

function getRouteMeta(pathname: string): { title: string; description: string } {
  const exact = ROUTE_METADATA[pathname];
  if (exact) return exact;
  if (pathname.startsWith("/projects/")) {
    return {
      title: "Project Details — Trevor Malone",
      description: "Detailed engineering overview and verified project links.",
    };
  }
  if (pathname.startsWith("/research/")) {
    return {
      title: "Research Details — Trevor Malone",
      description: "Research initiative scope, objectives, and technical publications.",
    };
  }
  if (pathname.startsWith("/systems-admin/")) {
    return {
      title: "Systems Administration Lab — Trevor Malone",
      description: "Systems administration lab objectives, implementation, verification, and lessons learned.",
    };
  }
  if (pathname.startsWith("/lab/")) {
    return {
      title: "Lab Exercise — Trevor Malone",
      description: "Network engineering home lab topology, addressing plan, and validation notes.",
    };
  }
  if (pathname.startsWith("/articles/")) {
    return {
      title: "Technical Article — Trevor Malone",
      description: "Technical article on network engineering, defensive AI, or cybersecurity.",
    };
  }
  return ROUTE_METADATA["/"];
}

function RouteAccessibilityAndMetadata() {
  const { pathname, hash } = useLocation();
  const isInitialMount = useRef(true);

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute("content", meta.description);
    }

    if (hash) {
      const targetId = hash.slice(1);
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (targetEl) {
        targetEl.scrollIntoView();
        isInitialMount.current = false;
        return;
      }
    }

    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    window.scrollTo(0, 0);
    const mainEl = document.getElementById("main-content");
    if (mainEl) {
      mainEl.focus({ preventScroll: true });
    }
  }, [pathname, hash]);

  return null;
}

const App = () => (
  <TooltipProvider>
    <BrowserRouter>
      <RouteAccessibilityAndMetadata />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/research" element={<Research />} />
        <Route path="/research/:slug" element={<ResearchDetail />} />
        <Route path="/lab" element={<Lab />} />
        <Route path="/systems-admin" element={<SystemsAdmin />} />
        <Route path="/systems-admin/:slug" element={<SystemsAdminLabDetail />} />
        <Route path="/lab/:slug" element={<LabDetail />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/articles/:slug" element={<ArticleDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </TooltipProvider>
);

export default App;

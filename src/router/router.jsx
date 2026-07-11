import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import ServiceDetails from "../pages/ServiceDetails";
import Insights from "../pages/Insights";
import BlogDetails from "../pages/BlogDetails";
import CaseStudies from "../pages/CaseStudies";
import Testimonials from "../pages/Testimonials";
import Contact from "../pages/Contact";
import Book from "../pages/Book";
import NotFound from "../pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "services", element: <Services /> },
      { path: "services/:slug", element: <ServiceDetails /> },
      { path: "insights", element: <Insights /> },
      { path: "insights/:slug", element: <BlogDetails /> },
      { path: "case-studies", element: <CaseStudies /> },
      { path: "testimonials", element: <Testimonials /> },
      { path: "contact", element: <Contact /> },
      { path: "book", element: <Book /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;

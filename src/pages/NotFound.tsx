import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Home, AlertCircle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="glass-panel rounded-3xl p-12 glow-border max-w-md">
          <AlertCircle className="w-20 h-20 text-primary mx-auto mb-6 animate-pulse-glow" />
          <h1 className="mb-4 text-6xl font-bold glow-text">404</h1>
          <p className="mb-8 text-xl text-muted-foreground">
            Oops! This location doesn't exist on our globe
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 glass-panel px-8 py-4 rounded-2xl glow-border hover:scale-105 transition-transform duration-300"
          >
            <Home className="w-5 h-5" />
            <span className="font-semibold">Return to Earth</span>
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;

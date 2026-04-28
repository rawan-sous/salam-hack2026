import { motion } from "framer-motion";
import { Link, useLocation } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

type NavBarProps = {
  sticky?: boolean;
};

export function NavBar({ sticky = true }: NavBarProps) {
  const { pathname } = useLocation();
  const links = [
    { to: "/", label: "Home" },
    { to: "/dashboard", label: "Dashboard" },
  ] as const;

  const headerClassName = `${sticky ? "sticky top-0 z-50 " : ""}w-full`;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={headerClassName}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="group flex items-center gap-2">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary glow-primary">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold tracking-tight">
            MoneyMind <span className="gradient-text">AI</span>
          </span>
        </Link>

        <nav className="glass hidden items-center gap-1 rounded-full px-2 py-1.5 md:flex">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative rounded-full px-4 py-1.5 text-sm transition-colors ${
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="navpill"
                    className="absolute inset-0 rounded-full bg-gradient-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{l.label}</span>
              </Link>
            );
          })}
        </nav>

        <Link
          to="/dashboard"
          className="rounded-full bg-gradient-primary px-5 py-2 text-sm font-medium text-primary-foreground shadow-card transition-transform hover:scale-105"
        >
          Launch demo
        </Link>
      </div>
    </motion.header>
  );
}

import { motion } from "framer-motion";
import { DEMO_USERS, type DemoUser } from "@/lib/demo-data";

interface Props {
  current: DemoUser["id"];
  onChange: (id: DemoUser["id"]) => void;
}

export function UserSwitcher({ current, onChange }: Props) {
  return (
    <div className="glass flex flex-wrap items-center gap-1 rounded-full p-1.5">
      {DEMO_USERS.map((u) => {
        const active = u.id === current;
        return (
          <button
            key={u.id}
            onClick={() => onChange(u.id)}
            className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors ${
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {active && (
              <motion.span
                layoutId="user-pill"
                className="absolute inset-0 rounded-full bg-gradient-primary"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 text-base">{u.avatar}</span>
            <span className="relative z-10 hidden font-medium sm:inline">{u.name.split(" — ")[0]}</span>
          </button>
        );
      })}
    </div>
  );
}

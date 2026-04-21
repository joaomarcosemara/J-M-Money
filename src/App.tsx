import React from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { Goal } from "./types";
import { DashboardView } from "./views/DashboardView";
import { CreateGoalView } from "./views/CreateGoalView";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [goal, setGoal] = useLocalStorage<Goal | null>("jm-money-goal", null);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30 overflow-x-hidden font-sans">
      <AnimatePresence mode="wait">
        {!goal ? (
          <motion.div
            key="create-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen"
          >
            <CreateGoalView onSave={(newGoal) => setGoal(newGoal)} />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard-view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen"
          >
            <DashboardView 
              goal={goal} 
              onUpdateGoal={setGoal} 
              onReset={() => setGoal(null)} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


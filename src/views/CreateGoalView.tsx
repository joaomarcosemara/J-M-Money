import React, { useState } from "react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Goal } from "@/src/types";
import { motion } from "motion/react";
import { TrendingUp, Target, Calendar } from "lucide-react";

interface CreateGoalViewProps {
  onSave: (goal: Goal) => void;
}

export function CreateGoalView({ onSave }: CreateGoalViewProps) {
  const [name, setName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !targetAmount) return;

    const newGoal: Goal = {
      id: crypto.randomUUID(),
      name,
      targetAmount: Number(targetAmount),
      currentAmount: 0,
      deadline: deadline || undefined,
      history: [],
    };
    onSave(newGoal);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-[80vh] flex-col justify-center max-w-md mx-auto px-4"
    >
      <div className="mb-10 text-center flex flex-col items-center">
        <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/20">
          <span className="text-zinc-950 font-black text-3xl">J&M</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-white mb-2 italic">Money</h1>
        <span className="bg-zinc-900 text-zinc-400 text-[10px] font-black uppercase px-3 py-1.5 rounded-full border border-zinc-800 tracking-widest mt-4 inline-block">
          Sua Nova Meta Financeira
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-zinc-900 border border-zinc-800 p-8 rounded-[2rem] shadow-2xl relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[50px] rounded-full pointer-events-none"></div>

        <div className="space-y-3 relative z-10">
          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 flex items-center gap-2">
            Nome da Meta
          </label>
          <Input
            type="text"
            placeholder="Ex: Viagem para o Japão 🇯🇵"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="h-14 text-base font-semibold"
          />
        </div>

        <div className="space-y-3 relative z-10">
          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 flex items-center gap-2">
            Valor Total
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">R$</span>
            <Input
              type="number"
              min="1"
              step="0.01"
              placeholder="15000"
              value={targetAmount}
              onChange={(e) => setTargetAmount(e.target.value)}
              required
              className="pl-12 h-14 text-lg font-mono font-bold"
            />
          </div>
        </div>

        <div className="space-y-3 relative z-10">
          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 flex items-center gap-2">
            Prazo (Opcional)
          </label>
          <Input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="h-14 font-medium text-zinc-300"
          />
        </div>

        <Button type="submit" size="lg" className="w-full mt-6 text-xl tracking-tight bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold h-16 rounded-2xl shadow-lg shadow-emerald-500/20 relative z-10">
          Começar a Guardar
        </Button>
      </form>
    </motion.div>
  );
}

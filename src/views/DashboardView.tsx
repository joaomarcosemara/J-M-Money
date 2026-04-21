import React, { useState } from "react";
import { Goal, Transaction } from "@/src/types";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Check, Target, Trophy, Clock, Flame, ChevronRight } from "lucide-react";

interface DashboardViewProps {
  goal: Goal;
  onUpdateGoal: (goal: Goal) => void;
  onReset: () => void;
}

export function DashboardView({ goal, onUpdateGoal, onReset }: DashboardViewProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [addAmount, setAddAmount] = useState("");
  const [addDescription, setAddDescription] = useState("");
  const [isConfirmingReset, setIsConfirmingReset] = useState(false);

  const progressPercent = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  const remaining = Math.max(goal.targetAmount - goal.currentAmount, 0);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(addAmount);
    if (!amount || amount <= 0) return;

    const newTx: Transaction = {
      id: crypto.randomUUID(),
      amount,
      date: new Date().toISOString(),
      description: addDescription || "Depósito",
    };

    onUpdateGoal({
      ...goal,
      currentAmount: goal.currentAmount + amount,
      history: [newTx, ...goal.history],
    });

    setAddAmount("");
    setAddDescription("");
    setIsAdding(false);
  };

  const getSavingsSuggestionText = () => {
    if (!goal.deadline || remaining <= 0) return null;
    const end = new Date(goal.deadline);
    const today = new Date();
    const daysLeft = Math.ceil((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysLeft <= 0) return { amount: "Prazo acabou!", desc: "Você passou do prazo." };
    
    const daily = remaining / daysLeft;
    const monthly = daily * 30;

    if (daysLeft < 30) {
      return { 
        amount: formatCurrency(daily), 
        desc: `Por dia para atingir a meta em ${daysLeft} dias.` 
      };
    }
    const monthsLeft = Math.ceil(daysLeft / 30);
    return { 
      amount: formatCurrency(monthly), 
      desc: `Por mês para atingir a meta em ${monthsLeft} meses.` 
    };
  };

  const getMotivation = () => {
    if (progressPercent >= 100) return "Você conseguiu! Meta alcançada! 🎉";
    if (progressPercent >= 90) return "Falta pouco, não desista agora 🔥";
    if (progressPercent >= 50) return "Metade do caminho já foi! Continue forte 🔥";
    if (progressPercent >= 25) return "Você está indo muito bem, continue assim 🔥";
    if (progressPercent > 0) return "Toda grande economia começa com o primeiro passo.";
    return "Disciplina hoje, dinheiro amanhã! Vamos começar?";
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(val);
  };

  const savingsSug = getSavingsSuggestionText();

  return (
    <div className="flex flex-col p-4 md:p-8 w-full max-w-5xl mx-auto min-h-screen">
      {/* Header */}
      <header className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
            <span className="text-zinc-950 font-black text-xl leading-none">J&M</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white italic truncate pr-4">Money</h1>
        </div>
        <button 
          onClick={() => setIsConfirmingReset(true)}
          className="flex items-center gap-2 bg-zinc-900/50 p-2 pr-4 rounded-full border border-zinc-800 hover:bg-zinc-800 transition-colors cursor-pointer group"
          title="Criar nova meta"
        >
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-zinc-950 transition-colors">
            <Target size={18} strokeWidth={2.5} />
          </div>
          <span className="text-sm font-medium text-zinc-300 group-hover:text-white hidden sm:inline-block">Trocar Meta</span>
        </button>
      </header>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 flex-1">
        
        {/* Left Column: Active Goal & Progress */}
        <div className="md:col-span-7 flex flex-col gap-6">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-zinc-900 border border-zinc-800 rounded-[2rem] p-8 md:p-10 flex flex-col justify-between h-full shadow-2xl relative overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none"></div>
            
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="flex-1 min-w-0 pr-4">
                  <span className="text-emerald-500 font-bold text-xs uppercase tracking-widest mb-2 block">Meta Ativa</span>
                  <h2 className="text-3xl md:text-4xl font-bold break-words pr-2">{goal.name}</h2>
                  <p className="text-zinc-400 mt-2 font-medium">Meta total: <span className="font-mono">{formatCurrency(goal.targetAmount)}</span></p>
                </div>
                {goal.deadline && (
                  <div className="text-right flex-shrink-0">
                    <span className="text-zinc-500 text-xs md:text-sm whitespace-nowrap block">Prazo</span>
                    <span className="text-zinc-300 text-sm whitespace-nowrap font-medium block">
                      {new Date(goal.deadline).toLocaleDateString("pt-BR", { month: 'short', year: 'numeric' }).replace('.', '')}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-8 md:mt-12">
                <div className="flex justify-between items-end mb-4">
                  <div className="flex flex-col">
                    <span className="text-zinc-500 text-sm mb-1 font-medium">Acumulado</span>
                    <span className="text-4xl md:text-5xl font-black text-white font-mono break-all leading-none">
                      {formatCurrency(goal.currentAmount)}
                    </span>
                  </div>
                  <div className="text-emerald-500 text-2xl md:text-3xl font-bold">
                    {progressPercent.toFixed(0)}%
                  </div>
                </div>
                
                {/* Large Progress Bar */}
                <div className="h-8 w-full bg-zinc-800 rounded-full overflow-hidden p-1">
                  <motion.div 
                    className="h-full bg-emerald-500 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  >
                     <div className="absolute top-0 right-0 bottom-0 w-8 bg-white/20 blur-[2px]" />
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Main Action Button area */}
            <div className="mt-8 relative z-20">
              <AnimatePresence mode="wait">
                {!isAdding ? (
                  <motion.div
                    key="btn"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                  >
                    <button 
                      onClick={() => setIsAdding(true)}
                      className="w-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold py-6 rounded-2xl flex items-center justify-center gap-3 transition-all transform active:scale-95 shadow-lg shadow-emerald-500/20"
                    >
                      <Plus size={28} strokeWidth={3} />
                      <span className="text-xl">Adicionar dinheiro</span>
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    onSubmit={handleAddSubmit}
                    className="bg-zinc-950 border border-emerald-500/30 p-5 rounded-[1.5rem] shadow-2xl relative"
                  >
                    <h3 className="font-bold tracking-tight text-white mb-4 uppercase text-xs text-emerald-500">Nova Adição</h3>
                    <div className="space-y-4">
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">R$</span>
                        <Input
                          type="number"
                          min="0.01"
                          step="0.01"
                          value={addAmount}
                          onChange={(e) => setAddAmount(e.target.value)}
                          placeholder="0,00"
                          autoFocus
                          required
                          className="pl-12 h-14 bg-zinc-900 border-zinc-800 text-lg font-mono focus-visible:ring-emerald-500 text-white"
                        />
                      </div>
                      <Input
                        type="text"
                        value={addDescription}
                        onChange={(e) => setAddDescription(e.target.value)}
                        placeholder="Descrição (ex: Econômia do almoço)"
                        className="h-12 bg-zinc-900 border-zinc-800 text-white"
                      />
                      <div className="flex gap-3 pt-2">
                        <Button 
                          type="button" 
                          variant="ghost" 
                          onClick={() => setIsAdding(false)}
                          className="flex-1 font-bold text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-xl"
                        >
                          Cancelar
                        </Button>
                        <Button type="submit" className="flex-1 bg-emerald-500 text-zinc-950 hover:bg-emerald-400 font-bold rounded-xl shadow-lg shadow-emerald-500/20">
                          Confirmar
                        </Button>
                      </div>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Stats & Motivation */}
        <div className="md:col-span-5 flex flex-col gap-6">
          
          {/* Summary Card */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-8"
          >
            <h3 className="text-zinc-500 font-bold text-xs uppercase tracking-widest mb-6">Resumo da Meta</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-zinc-400 font-medium">Faltam</span>
                <span className="text-xl font-bold font-mono">{formatCurrency(remaining)}</span>
              </div>
              {savingsSug && (
                <>
                  <div className="h-px bg-zinc-800"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-400 font-medium">Sugestão</span>
                    <div className="text-right">
                      <span className="text-xl font-bold text-emerald-400 font-mono">
                        {savingsSug.amount}
                      </span>
                      <p className="text-[10px] text-zinc-500 mt-1 uppercase font-bold tracking-wider">
                        {savingsSug.desc}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>

          {/* Motivation Card */}
          {remaining > 0 && (
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-emerald-500 rounded-3xl p-6 md:p-8 text-zinc-950 flex flex-col justify-between flex-1 relative overflow-hidden"
            >
              <div className="absolute -bottom-4 -right-4 text-zinc-950/10 pointer-events-none">
                <Flame size={120} strokeWidth={2} />
              </div>
              <div className="relative z-10">
                <span className="bg-zinc-950 text-white text-[10px] font-black uppercase px-2 py-1 rounded mb-4 inline-block tracking-tighter italic">
                  Daily Boost
                </span>
                <p className="text-2xl font-bold leading-tight mt-2 min-h-[80px]">
                  “{getMotivation()}”
                </p>
              </div>
              <p className="text-sm font-semibold opacity-80 relative z-10 italic mt-6 md:mt-2">Disciplina hoje, dinheiro amanhã 💰</p>
            </motion.div>
          )}

          {/* History / Evolução */}
          {goal.history.length > 0 && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden h-full min-h-[140px]"
            >
              <h3 className="text-zinc-500 font-bold text-xs uppercase tracking-widest mb-4">Últimas Adições</h3>
              <div className="space-y-4">
                {goal.history.slice(0, 3).map((tx) => (
                  <div key={tx.id} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400">
                         <Plus size={14} strokeWidth={3} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-zinc-200">{tx.description}</span>
                        <span className="text-[10px] text-zinc-500 font-medium uppercase tracking-wider">
                          {new Date(tx.date).toLocaleDateString("pt-BR", { day: '2-digit', month: 'short' })}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-emerald-400">
                      +{formatCurrency(tx.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </div>
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {isConfirmingReset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-zinc-900 border border-zinc-800 p-6 md:p-8 rounded-3xl max-w-sm w-full shadow-2xl relative overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-500/10 blur-[40px] rounded-full pointer-events-none"></div>
              
              <div className="w-12 h-12 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mb-6">
                <Target size={24} />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2">Criar Nova Meta?</h3>
              <p className="text-sm text-zinc-400 font-medium mb-8">
                Isso irá substituir sua meta atua e todo o progresso e histórico serão apagados. Deseja continuar?
              </p>
              
              <div className="flex gap-3">
                <Button 
                  onClick={() => setIsConfirmingReset(false)}
                  variant="ghost" 
                  className="flex-1 font-bold text-zinc-400 hover:text-white rounded-xl"
                >
                  Cancelar
                </Button>
                <Button 
                  onClick={onReset}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl border-0 shadow-lg shadow-red-500/20"
                >
                  Sim, Criar
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

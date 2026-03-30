import React, { useState, useEffect, useMemo } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Plus, 
  Trash2, 
  Moon, 
  Sun, 
  Filter, 
  Calendar, 
  ArrowRight, 
  Layout, 
  Target, 
  Zap, 
  Smartphone, 
  BarChart3, 
  Search,
  Edit2,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type Priority = 'low' | 'medium' | 'high';

interface Task {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  createdAt: number;
}

// --- Components ---

const Badge = ({ children, color }: { children: React.ReactNode; color: string }) => (
  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${color}`}>
    {children}
  </span>
);

export default function App() {
  // --- State ---
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [view, setView] = useState<'proposal' | 'app'>('proposal');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  // --- Persistence ---
  useEffect(() => {
    const savedTasks = localStorage.getItem('focusflow_tasks');
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error("Failed to load tasks", e);
      }
    }
    
    const savedTheme = localStorage.getItem('focusflow_theme');
    if (savedTheme === 'dark') setIsDarkMode(true);
  }, []);

  useEffect(() => {
    localStorage.setItem('focusflow_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('focusflow_theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // --- Handlers ---
  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    
    const task: Task = {
      id: crypto.randomUUID(),
      text: newTask.trim(),
      completed: false,
      priority,
      createdAt: Date.now(),
    };
    
    setTasks([task, ...tasks]);
    setNewTask('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const startEditing = (task: Task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const saveEdit = () => {
    if (!editingId) return;
    setTasks(tasks.map(t => t.id === editingId ? { ...t, text: editText } : t));
    setEditingId(null);
  };

  // --- Filtered Tasks ---
  const filteredTasks = useMemo(() => {
    return tasks.filter(t => {
      if (filter === 'pending') return !t.completed;
      if (filter === 'completed') return t.completed;
      return true;
    }).sort((a, b) => {
      const priorityMap = { high: 3, medium: 2, low: 1 };
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      if (priorityMap[a.priority] !== priorityMap[b.priority]) {
        return priorityMap[b.priority] - priorityMap[a.priority];
      }
      return b.createdAt - a.createdAt;
    });
  }, [tasks, filter]);

  // --- UI Sections ---

  const ProposalSection = () => (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-16">
      {/* 1. Contextualização */}
      <section id="context" className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">1. Proposta de Produto</h2>
          <p className="text-slate-500 dark:text-slate-400">Contextualização e Problema</p>
        </div>
        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p className="text-lg leading-relaxed">
            No mundo hiperconectado de hoje, a <strong>sobrecarga de informação</strong> tornou-se o maior obstáculo para a produtividade pessoal. 
            Muitas pessoas lutam para manter o foco em meio a notificações constantes e listas de tarefas fragmentadas.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
              <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <Target className="w-5 h-5 text-indigo-500" /> O Problema
              </h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400 text-sm">
                <li>• Dificuldade em priorizar o que realmente importa.</li>
                <li>• Ansiedade causada por listas intermináveis e desorganizadas.</li>
                <li>• Baixa produtividade devido à falta de clareza mental.</li>
              </ul>
            </div>
            <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
              <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-indigo-500" /> Público-Alvo
              </h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400 text-sm">
                <li>• <strong>Estudantes:</strong> Que precisam gerenciar prazos acadêmicos.</li>
                <li>• <strong>Profissionais:</strong> Buscando equilíbrio entre tarefas e reuniões.</li>
                <li>• <strong>Entusiastas de Organização:</strong> Pessoas que valorizam o minimalismo.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Objetivos */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">2. Objetivos da Solução</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Layout, label: "Organização Facilitada" },
            { icon: Zap, label: "Aumento de Foco" },
            { icon: Sun, label: "Interface Agradável" },
            { icon: BarChart3, label: "Controle de Prazos" }
          ].map((obj, i) => (
            <div key={i} className="flex flex-col items-center p-4 bg-slate-50 dark:bg-slate-900 rounded-xl text-center space-y-2">
              <obj.icon className="w-6 h-6 text-indigo-500" />
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{obj.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Jornada do Usuário */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">3. Jornada do Usuário</h2>
        <div className="relative border-l-2 border-indigo-100 dark:border-indigo-900 ml-4 space-y-8 pb-4">
          {[
            { title: "Acesso", desc: "O usuário acessa o FocusFlow via web ou mobile." },
            { title: "Entrada", desc: "Adiciona tarefas rapidamente usando o campo intuitivo." },
            { title: "Priorização", desc: "Define níveis de urgência para cada item." },
            { title: "Execução", desc: "Marca como concluído e sente a gratificação visual." }
          ].map((step, i) => (
            <div key={i} className="relative pl-8">
              <div className="absolute left-[-9px] top-1 w-4 h-4 rounded-full bg-indigo-500 border-4 border-white dark:border-slate-950" />
              <h4 className="font-bold text-slate-900 dark:text-white">{step.title}</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Apelo Mercadológico */}
      <section className="bg-indigo-600 rounded-3xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-4">4. Por que o FocusFlow?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-bold mb-1">Simplicidade</h4>
            <p className="text-indigo-100 text-sm">Menos é mais. Focamos no que você precisa fazer agora.</p>
          </div>
          <div>
            <h4 className="font-bold mb-1">Modernidade</h4>
            <p className="text-indigo-100 text-sm">Design inspirado nas melhores práticas de UI/UX atuais.</p>
          </div>
          <div>
            <h4 className="font-bold mb-1">Ubiquidade</h4>
            <p className="text-indigo-100 text-sm">Seus dados sempre com você através do armazenamento local.</p>
          </div>
        </div>
      </section>

      {/* 5-10. Detalhes Técnicos e Ciclo */}
      <section className="grid md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <h3 className="text-xl font-bold">5. Ciclo de Desenvolvimento</h3>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li>1. <strong>Requisitos:</strong> Mapeamento de dores do usuário.</li>
            <li>2. <strong>Design:</strong> Prototipagem minimalista no Figma.</li>
            <li>3. <strong>Dev:</strong> Implementação com React + Tailwind.</li>
            <li>4. <strong>Testes:</strong> Validação de fluxos e responsividade.</li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-bold">7. Arquitetura</h3>
          <div className="p-4 bg-slate-100 dark:bg-slate-900 rounded-lg font-mono text-xs">
            <p className="text-indigo-500">// Stack Tecnológica</p>
            <p>Frontend: React 19 + TypeScript</p>
            <p>Styling: Tailwind CSS 4</p>
            <p>Animations: Motion</p>
            <p>Storage: LocalStorage API</p>
          </div>
        </div>
      </section>

      <div className="flex justify-center pt-8">
        <button 
          onClick={() => setView('app')}
          className="group flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg shadow-indigo-200 dark:shadow-none"
        >
          Experimentar a Ferramenta <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );

  const AppSection = () => (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden"
      >
        {/* Header do App */}
        <div className="p-8 border-bottom border-slate-100 dark:border-slate-700">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Minhas Tarefas</h1>
              <p className="text-slate-500 text-sm">{new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Input Area */}
          <form onSubmit={addTask} className="space-y-4">
            <div className="relative">
              <input 
                type="text" 
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="O que precisa ser feito?"
                className="w-full pl-4 pr-12 py-4 bg-slate-50 dark:bg-slate-900 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all outline-none"
              />
              <button 
                type="submit"
                className="absolute right-2 top-2 p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-md"
              >
                <Plus className="w-6 h-6" />
              </button>
            </div>
            
            <div className="flex items-center justify-between gap-4">
              <div className="flex gap-2">
                {(['low', 'medium', 'high'] as Priority[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                      priority === p 
                        ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300' 
                        : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {p === 'low' ? 'Baixa' : p === 'medium' ? 'Média' : 'Alta'}
                  </button>
                ))}
              </div>
              
              <div className="flex items-center gap-2 text-slate-400">
                <Filter className="w-4 h-4" />
                <select 
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as any)}
                  className="bg-transparent text-xs font-bold outline-none cursor-pointer hover:text-indigo-500 transition-colors"
                >
                  <option value="all">Todas</option>
                  <option value="pending">Pendentes</option>
                  <option value="completed">Concluídas</option>
                </select>
              </div>
            </div>
          </form>
        </div>

        {/* Task List */}
        <div className="p-4 max-h-[500px] overflow-y-auto">
          <AnimatePresence mode="popLayout">
            {filteredTasks.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-16 h-16 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-slate-300" />
                </div>
                <p className="text-slate-400 text-sm">Nenhuma tarefa encontrada.</p>
              </motion.div>
            ) : (
              filteredTasks.map((task) => (
                <motion.div
                  key={task.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`group flex items-center gap-4 p-4 mb-2 rounded-2xl transition-all ${
                    task.completed 
                      ? 'bg-slate-50/50 dark:bg-slate-900/50 opacity-60' 
                      : 'bg-white dark:bg-slate-800 hover:shadow-md border border-slate-50 dark:border-slate-700'
                  }`}
                >
                  <button 
                    onClick={() => toggleTask(task.id)}
                    className={`transition-colors ${task.completed ? 'text-emerald-500' : 'text-slate-300 hover:text-indigo-500'}`}
                  >
                    {task.completed ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                  </button>
                  
                  <div className="flex-1 min-w-0">
                    {editingId === task.id ? (
                      <div className="flex gap-2">
                        <input 
                          autoFocus
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                          className="flex-1 bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded outline-none text-sm"
                        />
                        <button onClick={saveEdit} className="text-emerald-500"><CheckCircle2 className="w-4 h-4" /></button>
                        <button onClick={() => setEditingId(null)} className="text-rose-500"><X className="w-4 h-4" /></button>
                      </div>
                    ) : (
                      <div className="flex flex-col">
                        <span className={`text-sm font-medium truncate ${task.completed ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-200'}`}>
                          {task.text}
                        </span>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge color={
                            task.priority === 'high' ? 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400' :
                            task.priority === 'medium' ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' :
                            'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'
                          }>
                            {task.priority}
                          </Badge>
                          <span className="text-[10px] text-slate-400 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(task.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => startEditing(task)}
                      className="p-2 text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-all"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => deleteTask(task.id)}
                      className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
        
        {/* Footer do App */}
        <div className="p-6 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
          <span className="text-xs text-slate-400 font-medium">
            {tasks.filter(t => !t.completed).length} tarefas pendentes
          </span>
          <button 
            onClick={() => setTasks(tasks.filter(t => !t.completed))}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
          >
            Limpar Concluídas
          </button>
        </div>
      </motion.div>

      <div className="mt-8 text-center">
        <button 
          onClick={() => setView('proposal')}
          className="text-slate-400 hover:text-indigo-500 text-sm font-medium transition-colors"
        >
          Voltar para a Proposta do Produto
        </button>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('proposal')}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">FocusFlow</span>
          </div>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setView('proposal')}
              className={`text-sm font-semibold transition-colors ${view === 'proposal' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
            >
              Proposta
            </button>
            <button 
              onClick={() => setView('app')}
              className={`text-sm font-semibold transition-colors ${view === 'app' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
            >
              App
            </button>
            <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800" />
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section (Only on Proposal) */}
      {view === 'proposal' && (
        <header className="pt-20 pb-12 text-center space-y-6 px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-bold tracking-widest uppercase"
          >
            Produtividade Redefinida
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 dark:text-white"
          >
            Domine seu dia,<br /><span className="text-indigo-600">limpe sua mente.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-slate-500 dark:text-slate-400 text-lg md:text-xl"
          >
            Uma ferramenta minimalista projetada para quem valoriza o tempo e a clareza. 
            Organize suas tarefas com elegância e simplicidade.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 flex flex-col items-center gap-1"
          >
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Letícia Lorena Corgosinho Abreu</p>
            <p className="text-xs text-slate-400 dark:text-slate-500">PUCRS — Pós-Graduação em Desenvolvimento Full-Stack</p>
          </motion.div>
        </header>
      )}

      {/* Main Content */}
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, x: view === 'app' ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: view === 'app' ? -20 : 20 }}
            transition={{ duration: 0.3 }}
          >
            {view === 'proposal' ? ProposalSection() : AppSection()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-slate-800 dark:bg-slate-200 rounded flex items-center justify-center">
              <Zap className="w-4 h-4 text-white dark:text-slate-950" />
            </div>
            <span className="font-bold text-lg">FocusFlow</span>
          </div>
          
          <div className="flex gap-8 text-sm font-medium text-slate-500 dark:text-slate-400">
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacidade</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Termos</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Contato</a>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-xs text-slate-400">© 2026 FocusFlow. Feito para mentes produtivas.</p>
            <p className="text-[10px] text-slate-400/70 mt-1">Letícia Lorena Corgosinho Abreu · PUCRS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

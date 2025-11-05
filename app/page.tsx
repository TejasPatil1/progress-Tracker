"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Moon, Sun, RotateCcw, ChevronDown, Zap, Database, Brain, Rocket, Building2, Award } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

interface Task {
  id: string
  title: string
  completed: boolean
}

interface Phase {
  id: number
  title: string
  description: string
  duration: string
  icon: string
  color: string
  tasks: Task[]
}

const PHASE_ICONS: Record<string, React.ReactNode> = {
  zap: <Zap className="h-6 w-6" />,
  brain: <Brain className="h-6 w-6" />,
  database: <Database className="h-6 w-6" />,
  rocket: <Rocket className="h-6 w-6" />,
  building: <Building2 className="h-6 w-6" />,
  award: <Award className="h-6 w-6" />,
}

const PHASES: Phase[] = [
  {
    id: 0,
    title: "Foundations",
    description: "Environment setup, Python, EDA mastery",
    duration: "Month 1",
    icon: "zap",
    color: "from-blue-500 to-cyan-500",
    tasks: [
      { id: "p0-1", title: "Install Python 3.11, VS Code, Git + GitHub", completed: false },
      { id: "p0-2", title: "Create ml-template repo with virtual environment", completed: false },
      { id: "p0-3", title: "Master NumPy arrays and broadcasting", completed: false },
      { id: "p0-4", title: "Learn pandas: cleaning, groupby, merge", completed: false },
      { id: "p0-5", title: "Create data visualization with Matplotlib", completed: false },
      { id: "p0-6", title: "Complete Titanic EDA mini-project", completed: false },
    ],
  },
  {
    id: 1,
    title: "Core ML Engineering",
    description: "ML fundamentals, algorithms, PyTorch, deployment",
    duration: "Months 2-4",
    icon: "brain",
    color: "from-purple-500 to-pink-500",
    tasks: [
      { id: "p1-1", title: "Learn linear algebra for ML (vectors, matrices, dot products)", completed: false },
      { id: "p1-2", title: "Master gradient descent from scratch", completed: false },
      { id: "p1-3", title: "Implement Linear & Logistic Regression manually", completed: false },
      { id: "p1-4", title: "Build scikit-learn pipelines with preprocessing", completed: false },
      { id: "p1-5", title: "Evaluate models with ROC, F1, confusion matrix", completed: false },
      { id: "p1-6", title: "Train first PyTorch neural network", completed: false },
      { id: "p1-7", title: "Deploy model API with FastAPI + Docker", completed: false },
    ],
  },
  {
    id: 2,
    title: "Data & MLOps",
    description: "ETL pipelines, experiment tracking, CI/CD, cloud deployment",
    duration: "Months 5-8",
    icon: "database",
    color: "from-emerald-500 to-teal-500",
    tasks: [
      { id: "p2-1", title: "Learn SQL: SELECT, JOIN, GROUP BY, aggregation", completed: false },
      { id: "p2-2", title: "Build ETL pipeline: extract → transform → load", completed: false },
      { id: "p2-3", title: "Integrate MLflow for experiment tracking", completed: false },
      { id: "p2-4", title: "Set up GitHub Actions CI/CD pipeline", completed: false },
      { id: "p2-5", title: "Automate Docker image builds and registry push", completed: false },
      { id: "p2-6", title: "Deploy live model API to Render or GCP", completed: false },
      { id: "p2-7", title: "Add Prometheus metrics and Grafana monitoring", completed: false },
    ],
  },
  {
    id: 3,
    title: "Generative AI & LLMOps",
    description: "Embeddings, RAG, vector search, LangChain, caching",
    duration: "Months 9-12",
    icon: "rocket",
    color: "from-orange-500 to-red-500",
    tasks: [
      { id: "p3-1", title: "Learn tokenization and LLM fundamentals", completed: false },
      { id: "p3-2", title: "Compute embeddings with sentence-transformers", completed: false },
      { id: "p3-3", title: "Build FAISS index for vector search", completed: false },
      { id: "p3-4", title: "Implement LangChain RAG pipeline", completed: false },
      { id: "p3-5", title: "Add Redis caching layer", completed: false },
      { id: "p3-6", title: "Implement guardrails and safety filters", completed: false },
      { id: "p3-7", title: "Build Streamlit UI for RAG chatbot", completed: false },
      { id: "p3-8", title: "Deploy full RAG system with monitoring dashboard", completed: false },
    ],
  },
  {
    id: 4,
    title: "Scalable Architectures",
    description: "Kubernetes, Infrastructure as Code, observability",
    duration: "Months 13-15",
    icon: "building",
    color: "from-indigo-500 to-blue-500",
    tasks: [
      { id: "p4-1", title: "Learn Kubernetes basics: Pods, Deployments, Services", completed: false },
      { id: "p4-2", title: "Create k8s manifests for deployment and scaling", completed: false },
      { id: "p4-3", title: "Manage ConfigMaps and Secrets securely", completed: false },
      { id: "p4-4", title: "Learn Terraform for Infrastructure as Code", completed: false },
      { id: "p4-5", title: "Deploy cloud infra with Terraform", completed: false },
      { id: "p4-6", title: "Set up Prometheus scraping and Grafana dashboards", completed: false },
      { id: "p4-7", title: "Configure autoscaling with HPA", completed: false },
      { id: "p4-8", title: "Implement rolling updates and zero-downtime deployments", completed: false },
    ],
  },
  {
    id: 5,
    title: "Platform & Enterprise",
    description: "Golden paths, compliance, runbooks, capstone project",
    duration: "Months 16-18",
    icon: "award",
    color: "from-violet-500 to-purple-500",
    tasks: [
      { id: "p5-1", title: "Design AI project golden path template", completed: false },
      { id: "p5-2", title: "Learn compliance basics: ISO 27001, SOC2, GDPR", completed: false },
      { id: "p5-3", title: "Write operational runbooks for common incidents", completed: false },
      { id: "p5-4", title: "Document postmortem process and RCA", completed: false },
      { id: "p5-5", title: "Define SLOs, SLIs, and error budgets", completed: false },
      { id: "p5-6", title: "Build AI Platform Starter Kit repo", completed: false },
      { id: "p5-7", title: "Create personal portfolio website", completed: false },
      { id: "p5-8", title: "Prepare resume and practice mock interviews", completed: false },
    ],
  },
]

export default function RoadmapDashboard() {
  const [phases, setPhases] = useState<Phase[]>(PHASES)
  const [expandedPhases, setExpandedPhases] = useState<number[]>([0])
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("roadmap-progress")
    const savedDark = localStorage.getItem("roadmap-dark-mode")

    if (saved) {
      try {
        setPhases(JSON.parse(saved))
      } catch (e) {
        console.log("Error loading saved progress")
      }
    }

    if (savedDark) {
      setIsDark(JSON.parse(savedDark))
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("roadmap-progress", JSON.stringify(phases))
    }
  }, [phases, mounted])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("roadmap-dark-mode", JSON.stringify(isDark))
      if (isDark) {
        document.documentElement.classList.add("dark")
      } else {
        document.documentElement.classList.remove("dark")
      }
    }
  }, [isDark, mounted])

  const toggleTask = (phaseId: number, taskId: string) => {
    setPhases(
      phases.map((phase) => {
        if (phase.id === phaseId) {
          return {
            ...phase,
            tasks: phase.tasks.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task)),
          }
        }
        return phase
      }),
    )
  }

  const togglePhase = (phaseId: number) => {
    setExpandedPhases((expanded) =>
      expanded.includes(phaseId) ? expanded.filter((id) => id !== phaseId) : [...expanded, phaseId],
    )
  }

  const getPhaseProgress = (phase: Phase): number => {
    if (phase.tasks.length === 0) return 0
    const completed = phase.tasks.filter((t) => t.completed).length
    return Math.round((completed / phase.tasks.length) * 100)
  }

  const getGlobalProgress = (): number => {
    const allTasks = phases.flatMap((p) => p.tasks)
    if (allTasks.length === 0) return 0
    const completed = allTasks.filter((t) => t.completed).length
    return Math.round((completed / allTasks.length) * 100)
  }

  const resetProgress = () => {
    if (window.confirm("Are you sure you want to reset all progress?")) {
      const reset = phases.map((phase) => ({
        ...phase,
        tasks: phase.tasks.map((task) => ({ ...task, completed: false })),
      }))
      setPhases(reset)
    }
  }

  const globalProgress = getGlobalProgress()

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 text-foreground transition-colors duration-300">
        {/* Sticky Header */}
        <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                AI Engineering Roadmap
              </h1>
              <p className="text-sm text-muted-foreground mt-1">18-Month Master Plan by Tejas</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" onClick={() => setIsDark(!isDark)} className="rounded-full">
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              <Button variant="outline" size="sm" onClick={resetProgress} className="gap-2 bg-transparent">
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-8">
          {/* Global Progress */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Card className="mb-8 p-8 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 border border-blue-200 dark:border-blue-800">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">Overall Progress</h2>
                    <p className="text-sm text-muted-foreground mt-1">Your journey to AI mastery</p>
                  </div>
                  <span className="text-5xl font-bold bg-gradient-to-br from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                    {globalProgress}%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-4 overflow-hidden shadow-inner">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 shadow-lg"
                    initial={{ width: 0 }}
                    animate={{ width: `${globalProgress}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>
                <p className="text-sm font-medium text-foreground">
                  {phases.flatMap((p) => p.tasks).filter((t) => t.completed).length} of{" "}
                  {phases.flatMap((p) => p.tasks).length} tasks completed · Est.{" "}
                  {Math.ceil((18 * (100 - globalProgress)) / 100)} months remaining
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Phases Grid */}
          <div className="space-y-5">
            {phases.map((phase, index) => {
              const progress = getPhaseProgress(phase)
              const isExpanded = expandedPhases.includes(phase.id)

              return (
                <motion.div
                  key={phase.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                >
                  <Card className="overflow-hidden bg-card hover:shadow-lg transition-all duration-300 border-l-4 border-l-transparent hover:border-l-blue-500">
                    <button
                      onClick={() => togglePhase(phase.id)}
                      className="w-full px-6 py-5 flex items-center justify-between hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-5 flex-1 text-left">
                        <div className={`p-3 rounded-lg bg-gradient-to-br ${phase.color} shadow-md`}>
                          <div className="text-white">{PHASE_ICONS[phase.icon]}</div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold">
                            Phase {phase.id}: {phase.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-0.5">{phase.description}</p>
                          <p className="text-xs text-muted-foreground mt-1 font-medium">{phase.duration}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-5">
                        <div className="text-right">
                          <div className="text-sm font-bold text-primary">{progress}%</div>
                          <div className="text-xs text-muted-foreground">
                            {phase.tasks.filter((t) => t.completed).length}/{phase.tasks.length}
                          </div>
                        </div>
                        <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                          <ChevronDown className="h-5 w-5 text-muted-foreground" />
                        </motion.div>
                      </div>
                    </button>

                    {/* Phase Progress Bar */}
                    <div className="px-6 pb-4">
                      <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden shadow-inner">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${phase.color} shadow-md`}
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                      </div>
                    </div>

                    {/* Expanded Content */}
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: isExpanded ? "auto" : 0,
                        opacity: isExpanded ? 1 : 0,
                      }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 space-y-3 border-t border-border bg-muted/30">
                        {phase.tasks.map((task, taskIndex) => (
                          <motion.div
                            key={task.id}
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: taskIndex * 0.05, duration: 0.3 }}
                            className="flex items-start gap-3 group p-2 rounded-md hover:bg-muted/50 transition-colors"
                          >
                            <Checkbox
                              id={task.id}
                              checked={task.completed}
                              onCheckedChange={() => toggleTask(phase.id, task.id)}
                              className="rounded mt-0.5 flex-shrink-0"
                            />
                            <label
                              htmlFor={task.id}
                              className={`flex-1 text-sm cursor-pointer transition-all leading-relaxed ${
                                task.completed
                                  ? "line-through text-muted-foreground"
                                  : "text-foreground group-hover:text-primary font-medium"
                              }`}
                            >
                              {task.title}
                            </label>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* Motivational Footer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-14 text-center"
          >
            <Card className="p-8 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border border-slate-200 dark:border-slate-700">
              <p className="text-lg font-semibold text-foreground">Keep pushing forward!</p>
              <p className="text-sm text-muted-foreground mt-2">
                Every task completed brings you closer to becoming an AI Engineer. Track your progress and celebrate
                each milestone.
              </p>
            </Card>
          </motion.div>
        </main>
      </div>
    </div>
  )
}

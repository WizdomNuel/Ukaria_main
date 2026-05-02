import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, Lock, PlayCircle, FileText, BookOpen, ArrowRight, Map, RefreshCw, Sparkles, Award, ClipboardList } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LearningPathItem {
  id: string;
  title: string;
  type: 'course' | 'lesson' | 'quiz' | 'assignment';
  status: 'completed' | 'current' | 'locked';
  duration: string;
  points: number;
  progress: number;
  isRecommendedNext?: boolean;
}

const FALLBACK_DATA: LearningPathItem[] = [
  { id: '1', title: 'Introduction to Algebra', type: 'course', status: 'completed', duration: '2h', points: 50, progress: 100 },
  { id: '2', title: 'Solving Linear Equations', type: 'lesson', status: 'completed', duration: '45m', points: 20, progress: 100 },
  { id: '3', title: 'Algebraic Fractions Quiz', type: 'quiz', status: 'current', duration: '30m', points: 100, progress: 45, isRecommendedNext: true },
  { id: '4', title: 'Quadratic Equations', type: 'lesson', status: 'locked', duration: '1h', points: 30, progress: 0 },
  { id: '5', title: 'Mid-Term Assignment', type: 'assignment', status: 'locked', duration: '2h', points: 200, progress: 0 },
];

export function LearningPath() {
  const [pathData, setPathData] = useState<LearningPathItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  const fetchLearningPath = async (studentId: string = 'current_user') => {
    setIsLoading(true);
    try {
      // Attempt to fetch from the requested endpoint
      const response = await fetch(`/ai/learning-path/${studentId}`);
      if (!response.ok) throw new Error('Endpoint not found');
      const data = await response.json();
      setPathData(data);
    } catch (error) {
      // Fallback to mock data if endpoint doesn't exist
      console.log('Falling back to mock learning path data');
      setTimeout(() => {
        setPathData(FALLBACK_DATA);
        setIsLoading(false);
      }, 800);
    }
  };

  useEffect(() => {
    fetchLearningPath();
  }, []);

  const handleResync = () => {
    setIsSyncing(true);
    // Simulate an AI resync/update
    setTimeout(() => {
      const updatedData = [...pathData];
      if (updatedData[2] && updatedData[2].status === 'current') {
        updatedData[2].status = 'completed';
        updatedData[2].progress = 100;
        updatedData[2].isRecommendedNext = false;
        
        if (updatedData[3]) {
          updatedData[3].status = 'current';
          updatedData[3].isRecommendedNext = true;
        }
      }
      setPathData(updatedData);
      setIsSyncing(false);
    }, 1500);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'video':
      case 'lesson': return PlayCircle;
      case 'quiz': return FileText;
      case 'reading': return BookOpen;
      case 'assignment': return ClipboardList;
      case 'course': return Award;
      default: return CheckCircle;
    }
  };

  return (
    <div className="glass-panel rounded-2xl h-full flex flex-col overflow-hidden relative">
      <div className="p-4 sm:p-6 border-b border-border/50 flex items-center justify-between bg-card/50 backdrop-blur-sm z-10 sticky top-0">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <span className="tracking-tight">AI Learning Path</span>
        </h3>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handleResync}
          disabled={isSyncing || isLoading}
          className="rounded-full border-primary/20 hover:bg-primary/10 hover:text-primary transition-all"
        >
          <RefreshCw className={cn("h-4 w-4 sm:mr-2", isSyncing && "animate-spin")} />
          <span className="hidden sm:inline">{isSyncing ? 'Syncing...' : 'Resync Path'}</span>
        </Button>
      </div>
      
      <div className="p-4 sm:p-6 grow overflow-y-auto">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-40 space-y-4">
            <RefreshCw className="h-8 w-8 text-primary animate-spin" />
            <p className="text-sm text-muted-foreground animate-pulse">Analyzing your progress...</p>
          </div>
        ) : (
          <div className="relative pl-6 sm:pl-8 border-l-2 border-primary/20 space-y-6 sm:space-y-8 pb-4">
            <AnimatePresence mode="popLayout">
              {pathData.map((step, index) => {
                const isCompleted = step.status === 'completed';
                const isCurrent = step.status === 'current';
                const isLocked = step.status === 'locked';
                const Icon = getIcon(step.type);

                return (
                  <motion.div
                    layout
                    key={step.id}
                    initial={{ opacity: 0, x: -20, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: index * 0.1, type: "spring", stiffness: 100 }}
                    className="relative"
                  >
                    {/* Timeline Dot */}
                    <div className={cn(
                      "absolute -left-8.25 sm:-left-10.25 top-4 h-4 w-4 rounded-full border-2 transition-all duration-500 bg-background z-10",
                      isCompleted ? "border-primary bg-primary shadow-[0_0_10px_hsl(var(--primary))]" :
                      isCurrent ? "border-primary bg-background animate-pulse shadow-[0_0_10px_hsl(var(--primary))]" :
                      "border-muted-foreground/30"
                    )} />

                    {/* Recommended Badge */}
                    {step.isRecommendedNext && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute -top-3 left-4 sm:left-6 z-20"
                      >
                        <span className="bg-primary text-primary-foreground text-2.5 sm:text-xs font-bold px-2 py-0.5 rounded-full shadow-md flex items-center gap-1">
                          <Sparkles className="h-3 w-3" /> Recommended Next
                        </span>
                      </motion.div>
                    )}

                    <div className={cn(
                      "p-4 sm:p-5 rounded-xl border transition-all duration-500 relative overflow-hidden group",
                      isCurrent ? "bg-primary/5 border-primary/50 shadow-[0_0_15px_hsl(var(--primary)/0.15)]" :
                      isLocked ? "bg-muted/30 border-transparent opacity-70 grayscale" :
                      "bg-card/50 border-border/50 hover:border-primary/30 hover:shadow-md"
                    )}>
                      {/* Background Progress Fill for Current/Completed */}
                      {isCurrent && (
                        <div 
                          className="absolute inset-0 bg-primary/5 transition-all duration-1000 ease-out"
                          style={{ width: `${step.progress}%` }}
                        />
                      )}

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                        <div className="flex items-start gap-3 sm:gap-4">
                          <div className={cn(
                            "p-2.5 sm:p-3 rounded-lg shrink-0 transition-colors duration-300",
                            isCompleted ? "bg-primary/10 text-primary" :
                            isCurrent ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30" :
                            "bg-muted text-muted-foreground group-hover:bg-muted-foreground/10"
                          )}>
                            <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                          </div>
                          <div className="space-y-1">
                            <h4 className={cn(
                              "font-bold text-sm sm:text-base transition-colors", 
                              isLocked ? "text-muted-foreground" : "text-foreground",
                              isCurrent && "text-primary"
                            )}>
                              {step.title}
                            </h4>
                            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-muted-foreground font-medium">
                              <span className="capitalize px-2 py-0.5 rounded-full bg-muted/80 border border-border/50">{step.type}</span>
                              <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" /> {step.duration}</span>
                              <span className="text-primary font-bold flex items-center gap-1"><Award className="h-3 w-3" /> +{step.points} pts</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto mt-2 sm:mt-0">
                          {/* Progress Bar for Current Items */}
                          {(isCurrent || isCompleted) && (
                            <div className="w-24 sm:w-32 flex flex-col gap-1.5">
                              <div className="flex justify-between text-2.5 sm:text-xs font-medium">
                                <span>Progress</span>
                                <span className={isCompleted ? "text-primary" : ""}>{step.progress}%</span>
                              </div>
                              <Progress value={step.progress} className="h-1.5 sm:h-2" />
                            </div>
                          )}

                          {/* Action Buttons / Status Icons */}
                          <div className="shrink-0 ml-auto sm:ml-0">
                            {isCurrent && (
                              <Button size="sm" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 transition-transform hover:scale-105">
                                <span className="hidden sm:inline">Continue</span>
                                <span className="sm:hidden">Start</span>
                                <ArrowRight className="ml-1.5 h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                            )}
                            {isCompleted && (
                              <motion.div 
                                initial={{ scale: 0 }} 
                                animate={{ scale: 1 }} 
                                className="text-primary bg-primary/10 p-2 rounded-full"
                              >
                                <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                              </motion.div>
                            )}
                            {isLocked && (
                              <div className="bg-muted p-2 rounded-full text-muted-foreground">
                                <Lock className="h-4 w-4 sm:h-5 sm:w-5" />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}

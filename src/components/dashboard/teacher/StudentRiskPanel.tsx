import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, TrendingDown, TrendingUp, Activity, ShieldAlert, CheckCircle, HelpCircle, BookOpen, RefreshCw, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { toast } from 'sonner';

interface RiskPrediction {
  id: string;
  studentId: string;
  studentName: string;
  avatarUrl: string;
  courseName: string;
  riskScore: number; // 0-100
  trend: 'up' | 'down' | 'stable';
  factors: string[];
  suggestedInterventions: string[];
}

export function StudentRiskPanel({ teacherId = 'current-teacher' }: { teacherId?: string }) {
  const [predictions, setPredictions] = useState<RiskPrediction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actingOn, setActingOn] = useState<string | null>(null);

  useEffect(() => {
    const fetchPredictions = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`/ai/predict-risk/${teacherId}`);
        if (response.ok) {
          const data = await response.json();
          setPredictions(data);
        } else {
          // Fallback mock data
          await new Promise(resolve => setTimeout(resolve, 1500));
          setPredictions([
            {
              id: '1',
              studentId: 's1',
              studentName: 'Chinedu Okafor',
              avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chinedu',
              courseName: 'Advanced Mathematics',
              riskScore: 85,
              trend: 'up',
              factors: ['Missed 3 assignments', 'Low quiz scores (avg 45%)', 'Decreased login frequency'],
              suggestedInterventions: ['tutoring', 'resync lessons'],
            },
            {
              id: '2',
              studentId: 's2',
              studentName: 'Amina Bello',
              avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amina',
              courseName: 'Physics 101',
              riskScore: 62,
              trend: 'up',
              factors: ['Struggling with Chapter 4', 'Incomplete practice tests'],
              suggestedInterventions: ['extra quizzes'],
            },
            {
              id: '3',
              studentId: 's3',
              studentName: 'Emeka Johnson',
              avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emeka',
              courseName: 'Advanced Mathematics',
              riskScore: 25,
              trend: 'down',
              factors: ['Consistent attendance', 'Improving quiz scores'],
              suggestedInterventions: [],
            },
            {
              id: '4',
              studentId: 's4',
              studentName: 'Sarah Williams',
              avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
              courseName: 'Chemistry Basics',
              riskScore: 92,
              trend: 'up',
              factors: ['Failed midterm', 'No activity in 7 days'],
              suggestedInterventions: ['tutoring', 'resync lessons', 'extra quizzes'],
            }
          ]);
        }
      } catch (error) {
        toast.error('Failed to load risk predictions');
      } finally {
        setIsLoading(false);
      }
    };

    fetchPredictions();
  }, [teacherId]);

  const getRiskColor = (score: number) => {
    if (score >= 75) return 'text-red-600 bg-red-50 border-red-200';
    if (score >= 50) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-green-600 bg-green-50 border-green-200';
  };

  const getRiskIndicatorColor = (score: number) => {
    if (score >= 75) return 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.6)]';
    if (score >= 50) return 'bg-amber-500';
    return 'bg-green-500';
  };

  const getRiskLabel = (score: number) => {
    if (score >= 75) return 'High Risk';
    if (score >= 50) return 'Medium Risk';
    return 'Low Risk';
  };

  const handleIntervention = async (studentId: string, intervention: string) => {
    setActingOn(`${studentId}-${intervention}`);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success(`Intervention "${intervention}" initiated for student`);
    setActingOn(null);
  };

  const renderInterventionIcon = (type: string) => {
    switch (type) {
      case 'extra quizzes': return <HelpCircle className="h-3 w-3 mr-1" />;
      case 'tutoring': return <BookOpen className="h-3 w-3 mr-1" />;
      case 'resync lessons': return <RefreshCw className="h-3 w-3 mr-1" />;
      default: return <Activity className="h-3 w-3 mr-1" />;
    }
  };

  // Sort by risk score descending
  const sortedPredictions = [...predictions].sort((a, b) => b.riskScore - a.riskScore);

  return (
    <Card className="border-red-100 shadow-md overflow-hidden">
      <div className="bg-red-600 p-1"></div>
      <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-red-100 p-2 rounded-lg text-red-600">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold text-slate-800">AI Predictive Analytics</CardTitle>
              <CardDescription>Identify at-risk students and suggest early interventions</CardDescription>
            </div>
          </div>
          {isLoading && <Loader2 className="h-5 w-5 text-red-500 animate-spin" />}
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {isLoading && predictions.length === 0 ? (
          <div className="p-12 flex flex-col items-center justify-center text-slate-400">
            <Loader2 className="h-8 w-8 mb-4 animate-spin text-red-400" />
            <p>Analyzing student performance data...</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {sortedPredictions.map((student) => {
              const isHighRisk = student.riskScore >= 75;
              
              return (
                <div key={student.id} className="p-5 hover:bg-slate-50/50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-start gap-4 justify-between">
                    
                    {/* Student Info */}
                    <div className="flex items-start gap-4">
                      <div className="relative">
                        <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                          <AvatarImage src={student.avatarUrl} />
                          <AvatarFallback>{student.studentName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        {isHighRisk && (
                          <motion.div 
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full border-2 border-white flex items-center justify-center"
                          >
                            <ShieldAlert className="h-2 w-2 text-white" />
                          </motion.div>
                        )}
                      </div>
                      
                      <div>
                        <h4 className="font-bold text-slate-800 flex items-center gap-2">
                          {student.studentName}
                          <Badge variant="outline" className={`text-2.5 uppercase tracking-wider ${getRiskColor(student.riskScore)}`}>
                            {getRiskLabel(student.riskScore)}
                          </Badge>
                        </h4>
                        <p className="text-sm text-slate-500 mb-2">{student.courseName}</p>
                        
                        <div className="flex flex-wrap gap-2 mt-1">
                          {student.factors.map((factor, idx) => (
                            <span key={idx} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
                              {factor}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Risk Score & Actions */}
                    <div className="flex flex-col items-end gap-3 min-w-50">
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-sm font-medium text-slate-500">Risk Score</div>
                          <div className="flex items-center justify-end gap-1">
                            <span className="text-2xl font-bold text-slate-800">{student.riskScore}</span>
                            <span className="text-sm text-slate-400">/100</span>
                            {student.trend === 'up' ? (
                              <TrendingUp className="h-4 w-4 text-red-500 ml-1" />
                            ) : student.trend === 'down' ? (
                              <TrendingDown className="h-4 w-4 text-green-500 ml-1" />
                            ) : null}
                          </div>
                        </div>
                        
                        {/* Visual Indicator Gauge */}
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className="relative h-12 w-12 rounded-full border-4 border-slate-100 flex items-center justify-center overflow-hidden">
                                <div 
                                  className="absolute bottom-0 left-0 right-0 bg-slate-200 transition-all duration-1000"
                                  style={{ height: `${student.riskScore}%` }}
                                >
                                  <div className={`w-full h-full ${getRiskIndicatorColor(student.riskScore)} opacity-80`} />
                                </div>
                                <span className="relative z-10 text-xs font-bold mix-blend-difference text-white">
                                  {student.riskScore}%
                                </span>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="bg-slate-800 text-white border-none shadow-xl">
                              <p>Probability of falling behind</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>

                      {/* Interventions */}
                      {student.suggestedInterventions.length > 0 && (
                        <div className="flex flex-wrap justify-end gap-2 mt-2">
                          {student.suggestedInterventions.map((intervention, idx) => {
                            const isActing = actingOn === `${student.id}-${intervention}`;
                            return (
                              <Button
                                key={idx}
                                size="sm"
                                variant="outline"
                                onClick={() => handleIntervention(student.id, intervention)}
                                disabled={isActing}
                                className={`h-7 text-xs capitalize ${
                                  isHighRisk 
                                    ? 'border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800' 
                                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                                }`}
                              >
                                {isActing ? (
                                  <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                                ) : (
                                  renderInterventionIcon(intervention)
                                )}
                                {intervention}
                              </Button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                    
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

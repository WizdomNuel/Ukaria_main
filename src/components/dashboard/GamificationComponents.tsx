import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Star, Medal, Crown, Zap, Target } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { GamificationData } from '@/pages/dashboard/student/StudentDashboard';

export function PointsCounter({ points }: { points: number }) {
  return (
    <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover:neon-border transition-all duration-300">
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors" />
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Points</p>
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="text-4xl font-bold mt-2 neon-text"
          >
            {points.toLocaleString()}
          </motion.div>
        </div>
        <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20 shadow-[0_0_15px_hsl(var(--primary)/0.3)]">
          <Star className="h-7 w-7 text-primary fill-primary" />
        </div>
      </div>
    </div>
  );
}

export function BadgeList({ badges }: { badges: GamificationData['badges'] }) {
  return (
    <div className="glass-panel rounded-2xl overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Medal className="h-5 w-5 text-primary" />
          <span className="tracking-tight">Achievements</span>
        </h3>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "flex flex-col items-center text-center p-4 rounded-xl border transition-all duration-300",
                badge.earnedAt 
                  ? "bg-primary/5 border-primary/30 shadow-[0_0_10px_hsl(var(--primary)/0.1)] hover:shadow-[0_0_15px_hsl(var(--primary)/0.2)] hover:-translate-y-1" 
                  : "bg-muted/30 border-transparent opacity-60 grayscale hover:opacity-80"
              )}
            >
              <div className="text-4xl mb-3 drop-shadow-md">{badge.icon}</div>
              <div className="font-bold text-sm line-clamp-1">{badge.name}</div>
              <div className="text-xs text-muted-foreground line-clamp-2 mt-1">{badge.description}</div>
              {badge.earnedAt && (
                <Badge variant="secondary" className="mt-3 text-2.5 h-5 bg-primary/10 text-primary border-primary/20">
                  Earned
                </Badge>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Leaderboard({ leaderboard, currentStudentId }: { leaderboard: GamificationData['leaderboard'], currentStudentId: string }) {
  return (
    <div className="glass-panel rounded-2xl overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Trophy className="h-5 w-5 text-primary" />
          <span className="tracking-tight">Top Learners</span>
        </h3>
      </div>
      <div className="divide-y divide-border/50">
        {leaderboard.map((entry, index) => (
          <motion.div
            key={entry.studentId}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={cn(
              "flex items-center gap-4 p-4 hover:bg-primary/5 transition-colors duration-300",
              entry.studentId === currentStudentId && "bg-primary/5 border-l-2 border-primary"
            )}
          >
            <div className={cn(
              "w-8 h-8 flex items-center justify-center rounded-full font-bold text-sm shadow-sm",
              index === 0 ? "bg-yellow-100 text-yellow-700 ring-2 ring-yellow-200" :
              index === 1 ? "bg-gray-100 text-gray-700 ring-2 ring-gray-200" :
              index === 2 ? "bg-orange-100 text-orange-700 ring-2 ring-orange-200" :
              "text-muted-foreground bg-muted"
            )}>
              {index < 3 ? <Crown className="h-4 w-4" /> : entry.rank}
            </div>
            
            <Avatar className="h-10 w-10 border-2 border-background ring-2 ring-border/50">
              <AvatarImage src={entry.avatar} />
              <AvatarFallback>{entry.studentName[0]}</AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <div className="font-medium truncate flex items-center gap-2">
                {entry.studentName}
                {entry.studentId === currentStudentId && <Badge variant="outline" className="text-2.5 h-5 border-primary/30 text-primary">You</Badge>}
              </div>
              <div className="text-xs text-muted-foreground font-mono">{entry.points.toLocaleString()} pts</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function WeeklyChallenges({ challenges }: { challenges: GamificationData['weeklyChallenges'] }) {
  return (
    <div className="glass-panel rounded-2xl overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Target className="h-5 w-5 text-primary" />
          <span className="tracking-tight">Weekly Challenges</span>
        </h3>
      </div>
      <div className="p-6 space-y-4">
        {challenges.map((challenge, index) => {
          const progressPercentage = (challenge.progress / challenge.total) * 100;
          const isCompleted = challenge.progress >= challenge.total;

          return (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-xl border border-border/50 bg-card/50 hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
            >
              {challenge.isSuggested && !isCompleted && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-2.5 font-bold px-2 py-1 rounded-bl-lg flex items-center gap-1">
                  <Zap className="h-3 w-3" /> AI Suggested
                </div>
              )}
              
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-foreground">{challenge.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{challenge.description}</p>
                </div>
                <div className="flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-bold">
                  <Star className="h-3 w-3 fill-primary" />
                  +{challenge.reward}
                </div>
              </div>
              
              <div className="mt-4 space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span className={isCompleted ? "text-primary" : "text-muted-foreground"}>
                    {isCompleted ? "Completed!" : `${challenge.progress} / ${challenge.total}`}
                  </span>
                  <span className="text-primary">{Math.round(progressPercentage)}%</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
                    className={cn(
                      "h-full rounded-full shadow-[0_0_8px_hsl(var(--primary))]",
                      isCompleted ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "bg-primary"
                    )} 
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

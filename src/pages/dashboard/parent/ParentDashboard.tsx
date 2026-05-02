import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Clock, Activity, Award, TrendingUp, AlertCircle, Calendar, MessageSquare, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function ParentDashboard() {
  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8 pb-20 md:pb-0" // Extra padding for mobile bottom nav
    >
      {/* Header Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-md bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Children Enrolled</CardTitle>
              <Activity className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2</div>
              <p className="text-xs text-muted-foreground">Active profiles</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-md bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Attendance</CardTitle>
              <Clock className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">94%</div>
              <p className="text-xs text-muted-foreground">+2% from last month</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-md bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Courses Completed</CardTitle>
              <BookOpen className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground">Across all children</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-md bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Points</CardTitle>
              <Award className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">14,200</div>
              <p className="text-xs text-muted-foreground">Top 10% overall</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 space-y-6">
          {/* Child Progress Cards */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Children's Progress
            </h3>
            <div className="space-y-4">
              {/* Child 1 */}
              <Card className="border-none shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                <div className="h-2 w-full bg-linear-to-r from-primary to-blue-500" />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border-2 border-primary/20">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Chioma" alt="Chioma" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">Chioma Nwosu</h4>
                        <p className="text-sm text-muted-foreground">SS2 Science</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-green-500/10 text-green-500">Excellent</Badge>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">Mathematics</span>
                        <span className="text-primary font-bold">85%</span>
                      </div>
                      <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[85%]" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">Physics</span>
                        <span className="text-primary font-bold">92%</span>
                      </div>
                      <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 w-[92%]" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t flex justify-between items-center">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <AlertCircle className="h-4 w-4 text-yellow-500" /> 1 Assignment Due
                    </span>
                    <Button size="sm" variant="outline" className="rounded-full" onClick={() => toast.success('Viewing details...')}>View Details</Button>
                  </div>
                </CardContent>
              </Card>

              {/* Child 2 */}
              <Card className="border-none shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                <div className="h-2 w-full bg-linear-to-r from-purple-500 to-pink-500" />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border-2 border-primary/20">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Emeka" alt="Emeka" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">Emeka Nwosu</h4>
                        <p className="text-sm text-muted-foreground">JSS3 General</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-blue-500/10 text-blue-500">Good</Badge>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">Basic Science</span>
                        <span className="text-purple-500 font-bold">78%</span>
                      </div>
                      <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500 w-[78%]" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">English Language</span>
                        <span className="text-pink-500 font-bold">88%</span>
                      </div>
                      <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-pink-500 w-[88%]" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t flex justify-between items-center">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <CheckCircle className="h-4 w-4 text-green-500" /> All caught up!
                    </span>
                    <Button size="sm" variant="outline" className="rounded-full" onClick={() => toast.success('Viewing details...')}>View Details</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>

        <div className="col-span-3 space-y-6">
          {/* Upcoming Schedule */}
          <motion.div variants={itemVariants}>
            <Card className="border-none shadow-md bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Upcoming Classes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { child: 'Chioma', subject: 'Physics Live Class', time: 'Today, 4:00 PM', instructor: 'Mr. Adebayo' },
                    { child: 'Emeka', subject: 'Basic Tech Revision', time: 'Tomorrow, 2:00 PM', instructor: 'Mrs. Okon' },
                    { child: 'Chioma', subject: 'Math Quiz Deadline', time: 'Friday, 11:59 PM', instructor: 'System' },
                  ].map((event, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl border border-border/50 bg-background/50 hover:border-primary/50 transition-colors">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs shrink-0">
                        {event.child[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{event.subject}</p>
                        <p className="text-xs text-muted-foreground">{event.time} • {event.instructor}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Teacher Feedback */}
          <motion.div variants={itemVariants}>
            <Card className="border-none shadow-md bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Recent Feedback
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { child: 'Chioma', teacher: 'Mr. Adebayo', text: 'Chioma showed excellent understanding of the velocity concepts today.', date: 'Yesterday' },
                    { child: 'Emeka', teacher: 'Mrs. Okon', text: 'Emeka needs to spend a bit more time on his essay structure.', date: '2 days ago' },
                  ].map((feedback, i) => (
                    <div key={i} className="p-3 rounded-xl border border-border/50 bg-background/50">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold text-primary">{feedback.child}'s Teacher</span>
                        <span className="text-xs text-muted-foreground">{feedback.date}</span>
                      </div>
                      <p className="text-sm italic text-muted-foreground">"{feedback.text}"</p>
                      <p className="text-xs font-medium mt-2 text-right">- {feedback.teacher}</p>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full mt-2 rounded-full" onClick={() => toast.success('Opening messages...')}>Message Teachers</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

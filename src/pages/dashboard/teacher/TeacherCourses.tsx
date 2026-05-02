import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MOCK_COURSES } from '@/data/mockData';
import { Plus, Edit, Trash2, Eye, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function TeacherCourses() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      <motion.div 
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h2 className="text-3xl font-bold tracking-tight">My Courses</h2>
          <p className="text-muted-foreground">Manage your curriculum and content.</p>
        </div>
        
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button className="w-full sm:w-auto h-12 sm:h-10 rounded-full sm:rounded-md shadow-lg sm:shadow-none">
              <Plus className="mr-2 h-5 w-5 sm:h-4 sm:w-4" /> Create New Course
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-125 w-[95vw] max-h-[90vh] overflow-y-auto rounded-xl">
            <DialogHeader>
              <DialogTitle className="text-2xl">Create New Course</DialogTitle>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Course Title</Label>
                <Input id="title" placeholder="e.g. Advanced Mathematics for SS3" className="h-12 sm:h-10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Select>
                  <SelectTrigger className="h-12 sm:h-10">
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="math">Mathematics</SelectItem>
                    <SelectItem value="english">English Language</SelectItem>
                    <SelectItem value="physics">Physics</SelectItem>
                    <SelectItem value="chemistry">Chemistry</SelectItem>
                    <SelectItem value="biology">Biology</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="level">Level</Label>
                  <Select>
                    <SelectTrigger className="h-12 sm:h-10">
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="jss1">JSS 1</SelectItem>
                      <SelectItem value="jss2">JSS 2</SelectItem>
                      <SelectItem value="jss3">JSS 3</SelectItem>
                      <SelectItem value="ss1">SS 1</SelectItem>
                      <SelectItem value="ss2">SS 2</SelectItem>
                      <SelectItem value="ss3">SS 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Price ($)</Label>
                  <Input id="price" type="number" placeholder="0.00" className="h-12 sm:h-10" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Briefly describe the course content..." className="min-h-25" />
              </div>
              <Button className="w-full h-12 text-lg font-semibold rounded-full" onClick={() => setIsCreateModalOpen(false)}>
                Create Course
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      <motion.div 
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {MOCK_COURSES.map((course) => (
          <motion.div key={course.id} variants={itemVariants}>
            <Card className="flex flex-col group relative overflow-hidden h-full border-border/50 shadow-sm hover:shadow-md transition-all">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover rounded-t-lg transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-sm">
                  <Button size="icon" variant="secondary" className="h-10 w-10 rounded-full hover:scale-110 transition-transform" onClick={() => toast.success('Editing course...')}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="destructive" className="h-10 w-10 rounded-full hover:scale-110 transition-transform" onClick={() => toast.success('Course deleted.')}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <Badge className="absolute top-3 right-3 bg-background/80 backdrop-blur-md text-foreground border-none">{course.level}</Badge>
              </div>
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="line-clamp-1 text-lg">{course.title}</CardTitle>
                <div className="flex justify-between items-center text-sm text-muted-foreground mt-2">
                  <span>{course.subject}</span>
                  <Badge variant={course.rating > 4.5 ? 'default' : 'secondary'} className="text-xs">
                    {course.rating > 4.5 ? 'Best Seller' : 'Active'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-1 p-4 sm:p-6 pt-0">
                <div className="grid grid-cols-3 gap-2 text-center text-sm border-t border-border/50 pt-4">
                  <div>
                    <div className="font-bold text-base">245</div>
                    <div className="text-2.5 sm:text-xs text-muted-foreground uppercase tracking-wider">Students</div>
                  </div>
                  <div className="border-l border-r border-border/50">
                    <div className="font-bold text-base text-primary">${course.price.toLocaleString()}</div>
                    <div className="text-2.5 sm:text-xs text-muted-foreground uppercase tracking-wider">Price</div>
                  </div>
                  <div>
                    <div className="font-bold text-base flex items-center justify-center gap-1">
                      {course.rating} <span className="text-yellow-500 text-xs">★</span>
                    </div>
                    <div className="text-2.5 sm:text-xs text-muted-foreground uppercase tracking-wider">Rating</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MOCK_COURSES } from '@/data/mockData';
import { Search, Filter, BookOpen, Clock, BarChart, Star, ArrowRight, Video } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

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
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

  const filteredCourses = MOCK_COURSES.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = selectedLevel ? course.level === selectedLevel : true;
    return matchesSearch && matchesLevel;
  });

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Section */}
      <section className="bg-muted/30 py-12 border-b">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row justify-between items-end gap-6"
          >
            <div className="max-w-2xl">
              <Badge variant="secondary" className="mb-4">Catalog</Badge>
              <h1 className="text-4xl font-bold mb-4">Explore Our Intelligent Learning Paths</h1>
              <p className="text-xl text-muted-foreground">
                Discover a world of knowledge with our structured curriculum designed to help you master your subjects.
              </p>
            </div>
            
            {/* Search and Filter */}
            <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search courses, subjects..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button variant="outline" className="gap-2" onClick={() => toast.success('Opening filters...')}>
                <Filter className="h-4 w-4" />
                Filters
              </Button>
            </div>
          </motion.div>

          {/* Level Filters */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-2 mt-8"
          >
            {['All Levels', 'Nursery', 'Primary', 'JSS', 'SSS'].map((level) => (
              <Button
                key={level}
                variant={selectedLevel === (level === 'All Levels' ? null : level) ? 'default' : 'outline'}
                className="rounded-full"
                onClick={() => setSelectedLevel(level === 'All Levels' ? null : level)}
              >
                {level}
              </Button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 bg-background border-b">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-2">Top Categories</h2>
              <p className="text-muted-foreground">Browse courses by your favorite subjects.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                { name: 'Mathematics', icon: '📐', count: '120+ Courses' },
                { name: 'English', icon: '📚', count: '95+ Courses' },
                { name: 'Sciences', icon: '🔬', count: '150+ Courses' },
                { name: 'Arts', icon: '🎨', count: '60+ Courses' },
                { name: 'Commercial', icon: '💼', count: '80+ Courses' },
                { name: 'Technology', icon: '💻', count: '110+ Courses' }
              ].map((category, i) => (
                <motion.div variants={itemVariants} key={i} className="flex flex-col items-center justify-center p-6 bg-muted/20 rounded-2xl border hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer text-center group">
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{category.icon}</div>
                  <h3 className="font-bold text-sm mb-1">{category.name}</h3>
                  <p className="text-xs text-muted-foreground">{category.count}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Learning Paths Section */}
      <section className="py-12 bg-muted/10 border-b">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
              <div className="max-w-2xl">
                <Badge className="mb-2 bg-primary/10 text-primary hover:bg-primary/20 border-none">Guided Learning</Badge>
                <h2 className="text-2xl font-bold mb-2">Curated Learning Paths</h2>
                <p className="text-muted-foreground">Follow a structured path designed by experts to achieve specific academic goals.</p>
              </div>
              <Link to="/courses" className="w-full sm:w-auto">
                <Button variant="ghost" className="hover:text-primary">View All Paths <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'Exam Preparation Mastery', desc: 'A complete guide to acing your final exams with past questions and live tutoring.', level: 'SSS', duration: '6 Months' },
                { title: 'JSSCE Success Track', desc: 'Everything a Junior Secondary student needs to pass their Basic Education Certificate Examination.', level: 'JSS', duration: '4 Months' },
                { title: 'Primary Foundation Builder', desc: 'Strengthen core math and English skills for primary school students.', level: 'Primary', duration: '3 Months' }
              ].map((path, i) => (
                <motion.div variants={itemVariants} key={i}>
                  <Card className="border-none shadow-md hover:shadow-lg transition-shadow bg-card h-full flex flex-col">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-4">
                        <Badge variant="outline">{path.level}</Badge>
                        <span className="text-xs font-medium text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3"/> {path.duration}</span>
                      </div>
                      <CardTitle className="text-xl">{path.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="grow">
                      <p className="text-muted-foreground text-sm mb-6">{path.desc}</p>
                      <div className="w-full bg-muted rounded-full h-2 mb-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '0%' }}></div>
                      </div>
                      <p className="text-xs text-muted-foreground text-right">0% Completed</p>
                    </CardContent>
                    <CardFooter>
                      <Link to="/register" className="w-full">
                        <Button className="w-full">Enroll in Path</Button>
                      </Link>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-12 bg-background border-b">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <h2 className="text-2xl font-bold mb-8">Popular Categories</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                { name: 'Mathematics', icon: '📐', count: 120 },
                { name: 'Sciences', icon: '🔬', count: 85 },
                { name: 'Languages', icon: '📝', count: 64 },
                { name: 'Technology', icon: '💻', count: 42 },
                { name: 'Arts', icon: '🎨', count: 38 },
                { name: 'Business', icon: '📊', count: 29 },
              ].map((category, i) => (
                <motion.div variants={itemVariants} key={i} className="bg-muted/30 hover:bg-primary/5 border border-transparent hover:border-primary/20 rounded-xl p-4 text-center cursor-pointer transition-all hover:-translate-y-1">
                  <div className="text-3xl mb-2">{category.icon}</div>
                  <h3 className="font-semibold text-sm mb-1">{category.name}</h3>
                  <p className="text-xs text-muted-foreground">{category.count} Courses</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-12 grow">
        <div className="container mx-auto px-4">
          {filteredCourses.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Link to={`/courses/${course.id}`} className="group h-full block">
                    <Card className="h-full hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col border-muted group-hover:border-primary/50">
                      <div className="aspect-video relative overflow-hidden">
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Button variant="secondary" className="font-semibold">View Course</Button>
                        </div>
                        <Badge className="absolute top-3 right-3 bg-background/90 text-foreground backdrop-blur-sm shadow-sm">
                          {course.level}
                        </Badge>
                      </div>
                      
                      <CardHeader className="p-5 pb-2">
                        <div className="flex justify-between items-start mb-2">
                          <Badge variant="outline" className="text-xs font-normal text-muted-foreground">
                            {course.subject}
                          </Badge>
                          <div className="flex items-center gap-1 text-yellow-500 text-xs font-medium">
                            <Star className="h-3 w-3 fill-current" />
                            <span>{course.rating}</span>
                          </div>
                        </div>
                        <CardTitle className="text-lg font-bold line-clamp-2 group-hover:text-primary transition-colors">
                          {course.title}
                        </CardTitle>
                      </CardHeader>
                      
                      <CardContent className="p-5 pt-2 grow">
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                          {course.description}
                        </p>
                        
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <BookOpen className="h-3 w-3" />
                            <span>12 Lessons</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>4h 30m</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <BarChart className="h-3 w-3" />
                            <span>Beginner</span>
                          </div>
                        </div>
                      </CardContent>
                      
                      <CardFooter className="p-5 pt-0 border-t bg-muted/5 mt-auto">
                        <div className="flex items-center justify-between w-full mt-4">
                          <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-muted overflow-hidden border">
                              <img 
                                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${course.instructorId}`} 
                                alt={course.instructorName}
                                className="w-full h-full object-cover" 
                              />
                            </div>
                            <span className="text-xs font-medium text-muted-foreground truncate max-w-25">
                              {course.instructorName}
                            </span>
                          </div>
                          <div className="font-bold text-lg text-primary">
                            ${course.price.toLocaleString()}
                          </div>
                        </div>
                      </CardFooter>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div className="bg-muted/30 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Search className="h-10 w-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2">No courses found</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                We couldn't find any courses matching "{searchTerm}". Try adjusting your search or filters.
              </p>
              <Button onClick={() => { setSearchTerm(''); setSelectedLevel(null); }}>
                Clear All Filters
              </Button>
            </motion.div>
          )}
        </div>
      </section>
      {/* Why Learn With Us */}
      <section className="py-16 bg-muted/30 border-t">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Learn on Ukaria?</h2>
              <p className="text-muted-foreground">We provide the best tools and resources to ensure your academic success.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div variants={itemVariants} className="bg-background p-6 rounded-2xl shadow-sm border text-center">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Video className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Live Teaching</h3>
                <p className="text-muted-foreground">Attend live classes taught by experienced teachers, allowing you to interact, ask questions, and receive guidance in real time.</p>
              </motion.div>
              <motion.div variants={itemVariants} className="bg-background p-6 rounded-2xl shadow-sm border text-center">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Structured Curriculum</h3>
                <p className="text-muted-foreground">Follow a structured academic progression, ensuring that you build knowledge systematically.</p>
              </motion.div>
              <motion.div variants={itemVariants} className="bg-background p-6 rounded-2xl shadow-sm border text-center">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Student Growth System</h3>
                <p className="text-muted-foreground">Track your learning progress through performance analytics, quizzes, progress reports, and academic insights.</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

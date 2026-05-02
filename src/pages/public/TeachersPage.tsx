import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { MOCK_TEACHERS } from '@/data/mockData';
import { Star, BookOpen, User, Award, GraduationCap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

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

export function TeachersPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Section */}
      <section className="bg-muted/30 py-16">
        <motion.div 
          className="container mx-auto px-4 text-center max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="secondary" className="mb-4">Our Faculty</Badge>
          <h1 className="text-4xl font-bold mb-4">Meet Our Expert Teachers</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Learn from passionate educators who are experts in their fields and dedicated to your success.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/become-teacher">
              <Button size="lg">Become a Teacher</Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Why Learn From Us Section */}
      <section className="py-16 bg-background border-b">
        <motion.div 
          className="container mx-auto px-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="text-center mb-12">
            <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-4">Why Learn From Our Teachers?</motion.h2>
            <motion.p variants={itemVariants} className="text-muted-foreground max-w-2xl mx-auto">Our rigorous selection process ensures you learn from the best.</motion.p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Vetted Experts', desc: 'Every teacher undergoes a strict background check and skills assessment before joining.', icon: Award },
              { title: 'Passionate Educators', desc: 'Our teachers are not just knowledgeable; they are passionate about helping students succeed.', icon: User },
              { title: 'Interactive Learning', desc: 'Experience engaging lessons with teachers who use modern pedagogical techniques.', icon: BookOpen }
            ].map((feature, i) => (
              <motion.div key={i} variants={itemVariants} className="flex flex-col items-center text-center p-6 bg-muted/20 rounded-2xl border">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Teachers Grid */}
      <section className="py-12">
        <motion.div 
          className="container mx-auto px-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {MOCK_TEACHERS.map((teacher) => (
              <motion.div key={teacher.id} variants={itemVariants}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 group border-muted">
                  <CardHeader className="text-center pb-2 relative pt-12">
                    <div className="absolute top-4 right-4">
                      <Badge variant="outline" className="bg-background/50 backdrop-blur-sm">
                        <Award className="h-3 w-3 mr-1 text-yellow-500" />
                        Top Rated
                      </Badge>
                    </div>
                    <div className="w-32 h-32 mx-auto rounded-full bg-muted overflow-hidden mb-4 border-4 border-background shadow-lg group-hover:scale-105 transition-transform duration-300">
                      <img 
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${teacher.id}`} 
                        alt="Teacher" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardTitle className="text-xl font-bold">Teacher {teacher.id}</CardTitle>
                    <div className="text-sm text-primary font-medium flex flex-wrap justify-center gap-1 mt-2">
                      {teacher.subjects.map((subject, i) => (
                        <Badge key={i} variant="secondary" className="text-xs font-normal">
                          {subject}
                        </Badge>
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent className="text-center text-sm text-muted-foreground line-clamp-3 px-6">
                    {teacher.bio}
                  </CardContent>
                  <CardFooter className="flex flex-col gap-4 border-t pt-4 bg-muted/5 mt-4">
                    <div className="flex justify-between w-full text-sm text-muted-foreground px-2">
                      <div className="flex items-center gap-1" title="Rating">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-medium text-foreground">{teacher.rating}</span>
                      </div>
                      <div className="flex items-center gap-1" title="Students">
                        <User className="h-4 w-4" />
                        <span>{teacher.studentsCount} Students</span>
                      </div>
                      <div className="flex items-center gap-1" title="Courses">
                        <BookOpen className="h-4 w-4" />
                        <span>{teacher.coursesCount} Courses</span>
                      </div>
                    </div>
                    <Link to="/courses" className="w-full">
                      <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        View Profile
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Our Vetting Process */}
      <section className="py-20 bg-muted/30 border-y">
        <motion.div 
          className="container mx-auto px-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-4">Our Rigorous Vetting Process</motion.h2>
            <motion.p variants={itemVariants} className="text-muted-foreground text-lg">We ensure that only the best educators make it onto the Ukaria platform.</motion.p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Application Review', desc: 'We carefully review each applicant\'s educational background and teaching experience.' },
              { step: '02', title: 'Background Check', desc: 'Comprehensive identity and credential verification to ensure student safety.' },
              { step: '03', title: 'Demo Lesson', desc: 'Candidates submit a demo lesson to showcase their teaching style and subject mastery.' },
              { step: '04', title: 'Final Interview', desc: 'A one-on-one interview with our academic team to assess communication skills and passion.' },
            ].map((item, i) => (
              <motion.div key={i} variants={itemVariants} className="relative p-6 bg-background rounded-2xl shadow-sm border text-center">
                <div className="text-4xl font-black text-primary/10 absolute top-4 right-4">{item.step}</div>
                <h3 className="text-xl font-bold mb-3 mt-4">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <motion.div 
          className="container mx-auto px-4 text-center max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 inline-flex p-3 rounded-full bg-primary-foreground/10">
            <GraduationCap className="h-8 w-8" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Are you a passionate educator?</h2>
          <p className="text-xl opacity-90 mb-8">
            Join our community of teachers and help shape the future of education in Africa.
          </p>
          <Link to="/become-teacher">
            <Button size="lg" variant="secondary" className="font-bold">
              Start Teaching Today
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}

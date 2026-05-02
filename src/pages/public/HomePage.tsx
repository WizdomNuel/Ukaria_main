import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { motion, Variants } from 'framer-motion';
import { BookOpen, Users, Award, Video, CheckCircle, Star, ArrowRight, Mail } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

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

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: [0.25, 0.1, 0.25, 1] as const 
    } 
  },
};

const bounceButtonVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      type: "spring",
      stiffness: 300,
      damping: 15,
    } 
  },
  hover: {
    y: -5,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10
    }
  },
  tap: {
    scale: 0.95
  }
};

export function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-linear-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left pt-10 lg:pt-0"
          >
            <motion.div variants={heroItemVariants}>
              <Badge className="mb-6 px-4 py-1.5 text-sm font-medium bg-primary/10 text-primary hover:bg-primary/20 border-primary/20" variant="outline">
                🚀 Building Africa's Intelligent Learning Ecosystem
              </Badge>
            </motion.div>
            
            <motion.h1 variants={heroItemVariants} className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
              Learn <br />
              <span className="text-primary">Smarter.</span>
            </motion.h1>
            
            <motion.p variants={heroItemVariants} className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Ukaria is an AI-powered learning platform designed to combine intelligent technology with human teaching expertise to help students master their subjects and reach their full academic potential.
            </motion.p>
            
            <motion.div variants={heroItemVariants} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/courses">
                <motion.div
                  variants={bounceButtonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full font-semibold shadow-lg shadow-primary/20">
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>
              </Link>
              <Link to="/become-teacher">
                <motion.div
                  variants={bounceButtonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full border-2">
                    Become a Teacher
                  </Button>
                </motion.div>
              </Link>
            </motion.div>

            <motion.div variants={heroItemVariants} className="mt-12 flex items-center gap-6 pt-8 border-t justify-center lg:justify-start">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-muted overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="User" />
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold">10k+</div>
                <div className="text-sm text-muted-foreground">Active Students</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl bg-card border-4 border-background">
              <img
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Students learning together"
                className="w-full h-full object-cover aspect-4/3"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, type: "spring" }}
                className="absolute bottom-6 left-6 bg-background/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border max-w-xs"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-primary/20 p-3 rounded-full text-primary">
                    <Video className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">Live Classes</p>
                    <p className="text-sm text-muted-foreground">Join interactive sessions</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary rounded-full blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { label: 'Active Students', value: '10K+', icon: Users },
              { label: 'Expert Teachers', value: '500+', icon: Award },
              { label: 'Courses', value: '1.2K+', icon: BookOpen },
              { label: 'Success Rate', value: '98%', icon: Star },
            ].map((stat, i) => (
              <motion.div variants={itemVariants} key={i} className="flex flex-col items-center text-center">
                <div className="mb-4 p-3 rounded-full bg-primary/10 text-primary">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-10 md:mb-20"
          >
            <Badge variant="secondary" className="mb-4 text-primary bg-primary/10 hover:bg-primary/20">Core Product Pillars</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Reinventing Education
            </h2>
            <p className="text-muted-foreground text-lg">
              Ukaria is built around core pillars to transform how students learn across Africa.
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {[
              {
                icon: BookOpen,
                title: 'Intelligent Learning',
                desc: 'Artificial intelligence personalizes learning experiences for every student by analyzing performance, identifying weaknesses, and recommending targeted lessons.',
              },
              {
                icon: Video,
                title: 'Live Teaching',
                desc: 'Students can attend live classes taught by experienced teachers, allowing them to interact, ask questions, and receive guidance in real time.',
              },
              {
                icon: Award,
                title: 'Structured Curriculum',
                desc: 'The platform follows a structured academic progression, ensuring that students build knowledge systematically.',
              },
              {
                icon: CheckCircle,
                title: 'Student Growth System',
                desc: 'Ukaria tracks learning progress through performance analytics, quizzes, progress reports, and academic insights that help students continuously improve.',
              },
              {
                icon: Users,
                title: 'Teacher Ecosystem',
                desc: 'Ukaria empowers teachers with digital tools to create courses, host live classes, and reach students beyond traditional classrooms.',
              },
              {
                icon: Star,
                title: 'Advanced AI Capabilities',
                desc: 'Leverage AI Learning Path Generators, Homework Solvers, Voice Tutors, and Performance Analytics for a truly adaptive learning experience.',
              },
            ].map((feature, i) => (
              <motion.div variants={itemVariants} key={i}>
                <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card h-full">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Popular Courses Preview */}
      <section className="py-12 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row justify-between items-end mb-8 md:mb-12 gap-4"
          >
            <div className="w-full sm:w-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Popular Courses</h2>
              <p className="text-muted-foreground">Explore our highest-rated courses.</p>
            </div>
            <Link to="/courses" className="w-full sm:w-auto">
              <Button variant="ghost" className="w-full sm:w-auto hover:text-primary">View All <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </Link>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[1, 2, 3, 4].map((i) => (
              <motion.div variants={itemVariants} key={i}>
                <Link to={`/courses/${i}`} className="block h-full">
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer border-none shadow-md h-full">
                    <div className="aspect-video bg-muted relative overflow-hidden">
                      <img
                        src={`https://picsum.photos/seed/course${i}/400/225`}
                        alt="Course thumbnail"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <Badge className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm text-foreground">SS3</Badge>
                    </div>
                    <CardContent className="p-5">
                      <div className="text-xs text-primary font-bold mb-2 uppercase tracking-wider">Science</div>
                      <h3 className="font-bold text-lg mb-2 line-clamp-1 group-hover:text-primary transition-colors">Advanced Mathematics</h3>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-muted overflow-hidden">
                             <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="Instructor" />
                          </div>
                          <span className="text-xs text-muted-foreground font-medium">Mr. Okon</span>
                        </div>
                        <span className="font-bold text-primary">$5,000</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-10 md:mb-20"
          >
            <Badge variant="secondary" className="mb-4 text-primary bg-primary/10 hover:bg-primary/20">Our Solution</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">How Ukaria Works</h2>
            <p className="text-muted-foreground text-lg">
              Ukaria provides an intelligent learning platform that integrates AI, human teachers, and structured curriculum.
            </p>
          </motion.div>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-4 gap-8 relative"
          >
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-primary/10 -translate-y-1/2 z-0"></div>
            {[
              { step: '01', title: 'Artificial Intelligence', desc: 'Receive personalized academic support and targeted learning paths powered by AI.' },
              { step: '02', title: 'Human Teachers', desc: 'Access live classes with expert teachers for real-time feedback and guidance.' },
              { step: '03', title: 'Structured Curriculum', desc: 'Follow a systematic progression to build knowledge.' },
              { step: '04', title: 'Interactive Systems', desc: 'Transform learning from a passive experience into an interactive and adaptive process.' }
            ].map((item, i) => (
              <motion.div variants={itemVariants} key={i} className="relative z-10 flex flex-col items-center text-center bg-background p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mb-6 shadow-lg shadow-primary/30">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-10 md:mb-20"
          >
            <Badge variant="secondary" className="mb-4 text-primary bg-primary/10 hover:bg-primary/20">Success Stories</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">What Our Students Say</h2>
            <p className="text-muted-foreground text-lg">
              Don't just take our word for it. Hear from students who have transformed their grades with Ukaria.
            </p>
          </motion.div>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { name: 'Chioma Adebayo', role: 'Student', text: 'Ukaria helped me prepare for my exams. The live classes were interactive, and the recorded sessions allowed me to revise at my own pace. I scored straight As!', rating: 5 },
              { name: 'Emeka Nwosu', role: 'JSS2 Student', text: 'Math used to be my weakest subject, but the gamified learning and clear explanations from the expert teachers made it fun and easy to understand.', rating: 5 },
              { name: 'Aisha Bello', role: 'Parent', text: 'As a working mother, finding time to tutor my kids was hard. Ukaria provided a safe, comprehensive platform that aligns perfectly with their school curriculum.', rating: 5 }
            ].map((testimonial, i) => (
              <motion.div variants={itemVariants} key={i}>
                <Card className="bg-card border-none shadow-lg h-full">
                  <CardContent className="p-8">
                    <div className="flex gap-1 text-yellow-400 mb-6">
                      {[...Array(testimonial.rating)].map((_, j) => (
                        <Star key={j} className="w-5 h-5 fill-current" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-8 italic">"{testimonial.text}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 overflow-hidden">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${testimonial.name}`} alt={testimonial.name} />
                      </div>
                      <div>
                        <h4 className="font-bold">{testimonial.name}</h4>
                        <p className="text-sm text-primary">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-16"
          >
            <Badge variant="secondary" className="mb-4 text-primary bg-primary/10 hover:bg-primary/20">Got Questions?</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="w-full space-y-4">
              {[
                { q: 'Is Ukaria aligned with the African curriculum?', a: 'Yes, all our courses and materials are strictly aligned with the relevant educational curriculums across Africa for Nursery, Primary, and Secondary schools.' },
                { q: 'Can I access the classes offline?', a: 'While live classes require an internet connection, you can download course materials, notes, and specific recorded videos for offline viewing through our mobile app.' },
                { q: 'How do I pay for courses?', a: 'We accept all major debit cards, bank transfers, and USSD payments through our secure payment gateway.' },
                { q: 'Are the teachers qualified?', a: 'Absolutely. All our teachers go through a rigorous vetting process, background checks, and must possess relevant educational degrees and teaching experience.' },
                { q: 'Can parents track their child\'s progress?', a: 'Yes! We have a dedicated Parent Portal where you can monitor attendance, quiz scores, and overall learning progress in real-time.' }
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-muted/30 border rounded-lg px-6">
                  <AccordionTrigger className="text-left font-bold text-lg hover:no-underline hover:text-primary py-6">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base pb-6 leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="container mx-auto px-4 text-center relative z-10"
        >
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Join Africa's Intelligent Learning Ecosystem</h2>
            <p className="text-xl opacity-90 mb-10">
              Empowering every African student to achieve academic excellence and compete globally.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/register">
                <motion.div
                  whileHover={{ y: -5, transition: { type: "spring", stiffness: 400, damping: 10 } }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto h-14 px-10 text-lg font-bold rounded-full shadow-lg transition-transform">
                    Get Started for Free
                  </Button>
                </motion.div>
              </Link>
              <Link to="/contact">
                <motion.div
                  whileHover={{ y: -5, transition: { type: "spring", stiffness: 400, damping: 10 } }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-10 text-lg border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary rounded-full bg-transparent transition-transform">
                    Contact Sales
                  </Button>
                </motion.div>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

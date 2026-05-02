import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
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
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Section */}
      <section className="bg-muted/50 py-16">
        <motion.div 
          className="container mx-auto px-4 text-center max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="outline" className="mb-4">Contact Us</Badge>
          <h1 className="text-4xl font-bold mb-4">Get in Touch</h1>
          <p className="text-xl text-muted-foreground">
            Have questions about our courses, pricing, or technical support? We're here to help.
          </p>
        </motion.div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info & Map */}
          <motion.div 
            className="space-y-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <motion.div variants={itemVariants}>
                <Card className="h-full">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-full text-primary">
                        <MapPin className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Office Address</h3>
                        <p className="text-sm text-muted-foreground">
                          123 Education Way,<br />
                          Victoria Island,<br />
                          Nairobi, Kenya.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card className="h-full">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-full text-primary">
                        <Phone className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Phone</h3>
                        <p className="text-sm text-muted-foreground">
                          +254 800 123 4567<br />
                          +254 800 987 6543
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card className="h-full">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-full text-primary">
                        <Mail className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Email</h3>
                        <p className="text-sm text-muted-foreground">
                          support@ukaria.com<br />
                          info@ukaria.com
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card className="h-full">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-full text-primary">
                        <Clock className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Working Hours</h3>
                        <p className="text-sm text-muted-foreground">
                          Mon - Fri: 8am - 6pm<br />
                          Sat: 9am - 2pm
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Map Placeholder */}
            <motion.div variants={itemVariants} className="bg-muted rounded-xl h-75 w-full flex items-center justify-center relative overflow-hidden">
               <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Nairobi,Kenya&zoom=13&size=600x300&maptype=roadmap&key=YOUR_API_KEY')] bg-cover bg-center opacity-50 grayscale"></div>
               <div className="bg-background/80 backdrop-blur-sm p-4 rounded-lg z-10 text-center">
                 <MapPin className="h-8 w-8 text-primary mx-auto mb-2" />
                 <p className="font-bold">View on Google Maps</p>
               </div>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex justify-center gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <Button key={i} variant="outline" size="icon" className="rounded-full hover:bg-primary hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </Button>
              ))}
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Send us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Name</label>
                      <Input placeholder="Your name" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Email</label>
                      <Input type="email" placeholder="Your email" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Subject</label>
                    <Input placeholder="How can we help?" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Message</label>
                    <textarea 
                      className="flex min-h-50 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder="Type your message here..."
                    />
                  </div>
                  
                  <Button type="submit" className="w-full" size="lg">Send Message</Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Global Offices */}
        <motion.div 
          className="mt-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="text-center mb-12">
            <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-4">Our Offices</motion.h2>
            <motion.p variants={itemVariants} className="text-muted-foreground">Visit us at any of our locations across Africa.</motion.p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { city: 'Nairobi (HQ)', address: '123 Education Way, Westlands', phone: '+254 800 123 4567' },
              { city: 'Johannesburg', address: '45 Learning Crescent, Sandton', phone: '+27 800 987 6543' },
              { city: 'Accra', address: '78 Knowledge Avenue, East Legon', phone: '+233 800 555 1234' },
            ].map((office, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Card className="bg-muted/30 border-none shadow-sm text-center p-6 h-full">
                  <MapPin className="h-8 w-8 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">{office.city}</h3>
                  <p className="text-muted-foreground mb-2">{office.address}</p>
                  <p className="font-medium text-primary">{office.phone}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div 
          className="mt-20 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Quick answers to common questions.</p>
          </div>
          
          <Accordion type="single" collapsible className="w-full">
            {[
              { q: 'How do I enroll in a course?', a: 'Simply browse our courses, select the one you like, and click "Enroll Now". You can pay via card, bank transfer, or USSD.' },
              { q: 'Can I get a refund?', a: 'Yes, we offer a 30-day money-back guarantee for all courses if you are not satisfied with the content.' },
              { q: 'Are the certificates recognized?', a: 'Our certificates are recognized by leading institutions and employers across Africa. They demonstrate your proficiency in the subject matter.' },
              { q: 'Do you offer technical support?', a: 'Yes, our support team is available 24/7 to assist you with any technical issues you may encounter on the platform.' },
              { q: 'Can I download videos for offline viewing?', a: 'Yes, our mobile app allows you to download course videos and materials for offline access, perfect for learning on the go.' },
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left font-medium">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShoppingCart, Search, Star, Filter, ArrowRight, BookOpen, Video, FileText } from 'lucide-react';
import { toast } from 'sonner';

const PRODUCTS = [
  {
    id: 1,
    title: 'Advanced Calculus Masterclass',
    instructor: 'Dr. Sarah Johnson',
    price: 49.99,
    rating: 4.8,
    reviews: 124,
    type: 'course',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80',
    tags: ['Math', 'Advanced', 'Video'],
  },
  {
    id: 2,
    title: 'Complete Biology Study Guide',
    instructor: 'Prof. Michael Chen',
    price: 19.99,
    rating: 4.9,
    reviews: 89,
    type: 'ebook',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80',
    tags: ['Science', 'Biology', 'PDF'],
  },
  {
    id: 3,
    title: 'Python for Data Science Bootcamp',
    instructor: 'Alex Rivera',
    price: 89.99,
    rating: 4.7,
    reviews: 256,
    type: 'course',
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bfce8?auto=format&fit=crop&w=800&q=80',
    tags: ['Programming', 'Data', 'Interactive'],
  },
  {
    id: 4,
    title: 'World History Timeline Poster',
    instructor: 'History Dept.',
    price: 9.99,
    rating: 4.5,
    reviews: 42,
    type: 'material',
    image: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=800&q=80',
    tags: ['History', 'Printable', 'Visual'],
  },
  {
    id: 5,
    title: 'SAT Prep Practice Tests',
    instructor: 'Test Prep Masters',
    price: 29.99,
    rating: 4.6,
    reviews: 150,
    type: 'ebook',
    image: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=800&q=80',
    tags: ['Test Prep', 'SAT', 'PDF'],
  },
  {
    id: 6,
    title: 'Creative Writing Workshop',
    instructor: 'Emma Thompson',
    price: 39.99,
    rating: 4.9,
    reviews: 78,
    type: 'course',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead2708?auto=format&fit=crop&w=800&q=80',
    tags: ['English', 'Writing', 'Video'],
  },
];

export function StudentProducts() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || product.type === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'course': return <Video className="w-4 h-4 mr-1" />;
      case 'ebook': return <BookOpen className="w-4 h-4 mr-1" />;
      case 'material': return <FileText className="w-4 h-4 mr-1" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Marketplace</h2>
          <p className="text-muted-foreground">Discover courses, study guides, and learning materials.</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search products..." 
              className="pl-9 bg-card"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon" className="shrink-0" onClick={() => toast.success('Filtering products...')}>
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Categories */}
      <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
        <TabsList className="grid w-full max-w-2xl grid-cols-4 mb-6">
          <TabsTrigger value="all">All Products</TabsTrigger>
          <TabsTrigger value="course">Courses</TabsTrigger>
          <TabsTrigger value="ebook">E-Books</TabsTrigger>
          <TabsTrigger value="material">Materials</TabsTrigger>
        </TabsList>

        <TabsContent value={activeCategory} className="mt-0">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12 border border-dashed rounded-xl bg-card/50">
              <Search className="mx-auto h-12 w-12 text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-medium">No products found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className="h-full flex flex-col overflow-hidden group hover:border-primary/50 transition-all hover:shadow-md">
                    <div className="relative aspect-video overflow-hidden bg-muted">
                      <img 
                        src={product.image} 
                        alt={product.title}
                        className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute top-2 right-2 flex gap-1">
                        <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm font-semibold">
                          ${product.price}
                        </Badge>
                      </div>
                      <div className="absolute top-2 left-2">
                         <Badge variant="default" className="capitalize flex items-center shadow-sm">
                          {getTypeIcon(product.type)}
                          {product.type}
                        </Badge>
                      </div>
                    </div>
                    
                    <CardHeader className="p-4 pb-2">
                      <div className="flex items-center gap-1 text-sm text-yellow-500 mb-1 font-medium">
                        <Star className="h-4 w-4 fill-current" />
                        <span>{product.rating}</span>
                        <span className="text-muted-foreground ml-1">({product.reviews})</span>
                      </div>
                      <CardTitle className="text-lg line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                        {product.title}
                      </CardTitle>
                      <CardDescription className="text-sm mt-1">
                        By {product.instructor}
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="p-4 pt-0 flex-1">
                      <div className="flex flex-wrap gap-1 mt-3">
                        {product.tags.map(tag => (
                          <Badge key={tag} variant="outline" className="text-2.5 px-1.5 py-0 bg-muted/50">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    
                    <CardFooter className="p-4 pt-0 border-t border-border/50 mt-auto bg-muted/10 flex gap-2">
                      <Button variant="default" className="flex-1 gap-2 shadow-sm" onClick={() => toast.success('Added to cart!')}>
                        <ShoppingCart className="h-4 w-4" />
                        Add to Cart
                      </Button>
                      <Button variant="outline" size="icon" className="shrink-0" onClick={() => toast.success('Viewing product details...')}>
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

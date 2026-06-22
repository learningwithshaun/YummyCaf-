import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BottomNav from '@/components/BottomNav.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';
import { useCart } from '@/hooks/useCart.jsx';
import { formatCurrency } from '@/api/EcommerceApi';

const HomePage = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { addToCart } = useCart();

  const featuredItems = [
    {
      id: 1,
      name: 'Avocado Toast Bowl',
      description: 'Fresh avocado, poached eggs, whole grain toast',
      price: 8.99,
      category: 'Breakfast',
      image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'Berry Smoothie Bowl',
      description: 'Mixed berries, granola, chia seeds, honey',
      price: 7.49,
      category: 'Breakfast',
      image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      name: 'Grilled Chicken Wrap',
      description: 'Grilled chicken, fresh veggies, tahini sauce',
      price: 9.99,
      category: 'Lunch',
      image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      name: 'Quinoa Power Bowl',
      description: 'Quinoa, roasted vegetables, chickpeas, tahini',
      price: 10.49,
      category: 'Lunch',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'
    }
  ];

  const handleAddToCart = (item) => {
    addToCart(
      {
        id: item.id,
        name: item.name,
        price: item.price * 100,
        image: item.image
      },
      null,
      1,
      99
    );
  };

  return (
    <>
      <Helmet>
        <title>Cyngatha Fresh - Start Your Day Fresh</title>
        <meta name="description" content="Fresh, healthy meals delivered to your campus kiosk. Order breakfast, lunch, snacks and more." />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header onCartOpen={() => setIsCartOpen(true)} />

        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1800&q=85"
              alt="Fresh breakfast spread with fruits and healthy options"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight" style={{ letterSpacing: '-0.02em' }}>
                Start your day fresh
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
                Healthy, delicious meals delivered to your campus kiosk in minutes
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/menu">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white text-lg px-8 py-6">
                    Order Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/allergens">
                  <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 text-lg px-8 py-6">
                    View Menu
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-8 shadow-sm"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <Leaf className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Fresh Ingredients</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Locally sourced, organic ingredients prepared daily for maximum freshness
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-8 shadow-sm"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Quick pickup</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Order ahead and pick up from your nearest campus kiosk in 15 minutes
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-8 shadow-sm"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Campus locations</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Multiple pickup points across campus for your convenience
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Menu */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight" style={{ letterSpacing: '-0.02em' }}>
                Featured menu
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Handpicked favorites to fuel your day
              </p>
            </div>

            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="breakfast">Breakfast</TabsTrigger>
                <TabsTrigger value="lunch">Lunch</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {featuredItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
                    >
                      <div className="flex flex-col sm:flex-row">
                        <div className="sm:w-2/5 h-48 sm:h-auto overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="sm:w-3/5 p-6 flex flex-col">
                          <div className="flex-1">
                            <span className="text-xs font-medium text-primary uppercase tracking-wider">
                              {item.category}
                            </span>
                            <h3 className="text-xl font-semibold mt-2 mb-2">{item.name}</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                          <div className="flex items-center justify-between mt-4">
                            <span className="text-2xl font-bold">{formatCurrency(item.price * 100)}</span>
                            <Button
                              onClick={() => handleAddToCart(item)}
                              className="bg-primary hover:bg-primary/90 text-white"
                            >
                              Add to Cart
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="breakfast" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {featuredItems.filter(item => item.category === 'Breakfast').map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
                    >
                      <div className="flex flex-col sm:flex-row">
                        <div className="sm:w-2/5 h-48 sm:h-auto overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="sm:w-3/5 p-6 flex flex-col">
                          <div className="flex-1">
                            <span className="text-xs font-medium text-primary uppercase tracking-wider">
                              {item.category}
                            </span>
                            <h3 className="text-xl font-semibold mt-2 mb-2">{item.name}</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                          <div className="flex items-center justify-between mt-4">
                            <span className="text-2xl font-bold">{formatCurrency(item.price * 100)}</span>
                            <Button
                              onClick={() => handleAddToCart(item)}
                              className="bg-primary hover:bg-primary/90 text-white"
                            >
                              Add to Cart
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="lunch" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {featuredItems.filter(item => item.category === 'Lunch').map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
                    >
                      <div className="flex flex-col sm:flex-row">
                        <div className="sm:w-2/5 h-48 sm:h-auto overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="sm:w-3/5 p-6 flex flex-col">
                          <div className="flex-1">
                            <span className="text-xs font-medium text-primary uppercase tracking-wider">
                              {item.category}
                            </span>
                            <h3 className="text-xl font-semibold mt-2 mb-2">{item.name}</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                          <div className="flex items-center justify-between mt-4">
                            <span className="text-2xl font-bold">{formatCurrency(item.price * 100)}</span>
                            <Button
                              onClick={() => handleAddToCart(item)}
                              className="bg-primary hover:bg-primary/90 text-white"
                            >
                              Add to Cart
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>

            <div className="text-center mt-12">
              <Link to="/menu">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  View Full Menu
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <Footer />
        <BottomNav />
        <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      </div>
    </>
  );
};

export default HomePage;

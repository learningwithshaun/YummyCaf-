import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Check, Clock, Package, MapPin, Download, HelpCircle, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BottomNav from '@/components/BottomNav.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';
import { formatCurrency } from '@/api/EcommerceApi';

const OrderTrackingPage = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const order = {
    id: 'CAF-8821',
    status: 'preparing',
    timestamp: '2026-06-16 10:23 AM',
    estimatedTime: '15 mins',
    pickupLocation: {
      name: 'Main Campus Kiosk',
      address: '123 University Ave, Building A',
      kiosk: 'Kiosk #3'
    },
    items: [
      {
        id: 1,
        name: 'Avocado Toast Bowl',
        customization: 'Extra spicy',
        quantity: 1,
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=200&h=200&fit=crop'
      },
      {
        id: 2,
        name: 'Green Detox Juice',
        customization: 'No ice',
        quantity: 1,
        price: 5.99,
        image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=200&h=200&fit=crop'
      }
    ],
    subtotal: 14.98,
    tax: 1.20,
    total: 16.18
  };

  const steps = [
    { id: 1, label: 'Order received', status: 'completed', icon: Check },
    { id: 2, label: 'Preparing', status: 'active', icon: Clock },
    { id: 3, label: 'Ready for pickup', status: 'pending', icon: Package },
    { id: 4, label: 'Completed', status: 'pending', icon: Check }
  ];

  return (
    <>
      <Helmet>
        <title>{`Order ${order.id} - Cyngatha Fresh`}</title>
        <meta name="description" content="Track your order status and pickup details" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background pb-20 md:pb-0">
        <Header onCartOpen={() => setIsCartOpen(true)} />

        <div className="flex-1 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-card rounded-2xl p-8 shadow-sm">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h1 className="text-3xl font-bold mb-2">Order #{order.id}</h1>
                      <p className="text-muted-foreground">{order.timestamp}</p>
                    </div>
                    <div className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-medium">
                      Preparing Order
                    </div>
                  </div>

                  <div className="bg-muted/50 rounded-xl p-6 mb-8">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="h-5 w-5 text-primary" />
                      <span className="font-semibold">Estimated pickup time</span>
                    </div>
                    <p className="text-2xl font-bold">Ready in {order.estimatedTime}</p>
                  </div>

                  <div className="space-y-6">
                    {steps.map((step, index) => {
                      const Icon = step.icon;
                      return (
                        <div key={step.id} className="flex items-start gap-4">
                          <div className="relative">
                            <div
                              className={`w-12 h-12 rounded-full flex items-center justify-center ${
                                step.status === 'completed'
                                  ? 'bg-primary text-white'
                                  : step.status === 'active'
                                  ? 'bg-primary/20 text-primary'
                                  : 'bg-muted text-muted-foreground'
                              }`}
                            >
                              <Icon className="h-6 w-6" />
                            </div>
                            {index < steps.length - 1 && (
                              <div
                                className={`absolute left-1/2 top-12 w-0.5 h-12 -translate-x-1/2 ${
                                  step.status === 'completed' ? 'bg-primary' : 'bg-muted'
                                }`}
                              />
                            )}
                          </div>
                          <div className="flex-1 pt-2">
                            <p
                              className={`font-semibold ${
                                step.status === 'pending' ? 'text-muted-foreground' : ''
                              }`}
                            >
                              {step.label}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-card rounded-2xl p-8 shadow-sm">
                  <div className="flex items-center gap-2 mb-6">
                    <MapPin className="h-5 w-5 text-primary" />
                    <h2 className="text-xl font-semibold">Pickup location</h2>
                  </div>
                  <div className="space-y-2 mb-6">
                    <p className="font-semibold">{order.pickupLocation.name}</p>
                    <p className="text-muted-foreground">{order.pickupLocation.address}</p>
                    <p className="text-sm text-primary font-medium">{order.pickupLocation.kiosk}</p>
                  </div>
                  <div className="bg-muted/50 rounded-xl h-48 flex items-center justify-center">
                    <MapPin className="h-12 w-12 text-muted-foreground" />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Tag className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-lg">15% OFF your next order</p>
                      <p className="text-sm text-muted-foreground">Use code: FRESH15</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="bg-card rounded-2xl p-6 shadow-sm sticky top-24 space-y-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-4">Order details</h3>
                    <div className="space-y-4">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex gap-3">
                          <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm">{item.name}</p>
                            <p className="text-xs text-muted-foreground">{item.customization}</p>
                            <div className="flex items-center justify-between mt-1">
                              <span className="text-xs text-muted-foreground">Qty: {item.quantity}</span>
                              <span className="text-sm font-semibold">{formatCurrency(item.price * 100)}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-medium">{formatCurrency(order.subtotal * 100)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax</span>
                      <span className="font-medium">{formatCurrency(order.tax * 100)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span>{formatCurrency(order.total * 100)}</span>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4">
                    <Button variant="outline" className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Download Receipt
                    </Button>
                    <Button variant="outline" className="w-full">
                      <HelpCircle className="h-4 w-4 mr-2" />
                      Need Help?
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Footer />
        <BottomNav />
        <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      </div>
    </>
  );
};

export default OrderTrackingPage;

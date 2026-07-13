import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ChevronRight, CreditCard, Smartphone, Bookmark, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BottomNav from '@/components/BottomNav.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';
import { useCart } from '@/hooks/useCart.jsx';
import { toast } from 'sonner';
import { formatCurrency } from '@/api/EcommerceApi';
import { useOrders } from '@/hooks/useOrders.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';

const CheckoutPage = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [saveCard, setSaveCard] = useState(false);
  const [loading, setLoading] = useState(false);
  const { cartItems, getCartTotalInCents, clearCart } = useCart();
  const { createOrder } = useOrders();
  const { user } = useAuth();
  const navigate = useNavigate();

  const subtotal = getCartTotalInCents() / 100;
  const serviceFee = 1.99;
  const total = subtotal + serviceFee;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      navigate('/menu');
      setLoading(false);
      return;
    }

    await new Promise(resolve => setTimeout(resolve, 1500));

    const order = createOrder({
      pickupLocation: {
        name: user?.pickupLocation || 'Main Campus Kiosk',
        address: '123 University Ave, Building A',
        kiosk: 'Kiosk #3',
      },
      items: cartItems.map((item) => ({
        id: item.variant.id,
        name: item.product.title,
        customization: item.variant.title,
        quantity: item.quantity,
        priceInCents: item.variant.sale_price_in_cents ?? item.variant.price_in_cents,
        image: item.product.image,
      })),
      subtotalInCents: getCartTotalInCents(),
      serviceFeeInCents: Math.round(serviceFee * 100),
      totalInCents: Math.round(total * 100),
    });
    clearCart();
    toast.success('Payment confirmed');
    navigate(`/orders/${order.id}`);
    setLoading(false);
  };

  return (
    <>
      <Helmet>
        <title>Checkout - Cyngatha Fresh</title>
        <meta name="description" content="Complete your order securely" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background pb-20 md:pb-0">
        <Header onCartOpen={() => setIsCartOpen(true)} />

        <div className="flex-1 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to="/menu" className="hover:text-primary">Menu</Link>
              <ChevronRight className="h-4 w-4" />
              <Link to="/cart" className="hover:text-primary">My Cart</Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-foreground font-medium">Payment</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="bg-card rounded-2xl p-8 shadow-sm">
                  <h1 className="text-3xl font-bold mb-6">Secure payment</h1>

                  <Tabs defaultValue="card" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 mb-8">
                      <TabsTrigger value="card">
                        <CreditCard className="h-4 w-4 mr-2" />
                        Credit Card
                      </TabsTrigger>
                      <TabsTrigger value="mobile">
                        <Smartphone className="h-4 w-4 mr-2" />
                        Mobile Money
                      </TabsTrigger>
                      <TabsTrigger value="saved">
                        <Bookmark className="h-4 w-4 mr-2" />
                        Saved Cards
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="card" className="mt-0">
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                          <Label htmlFor="cardNumber">Card number</Label>
                          <Input
                            id="cardNumber"
                            placeholder="1234 5678 9012 3456"
                            required
                            className="text-foreground"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="expiry">Expiry date</Label>
                            <Input
                              id="expiry"
                              placeholder="MM/YY"
                              required
                              className="text-foreground"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cvv">CVV</Label>
                            <Input
                              id="cvv"
                              placeholder="123"
                              required
                              maxLength={3}
                              className="text-foreground"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="cardName">Cardholder name</Label>
                          <Input
                            id="cardName"
                            placeholder="Maya Chen"
                            required
                            className="text-foreground"
                          />
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="saveCard"
                            checked={saveCard}
                            onCheckedChange={setSaveCard}
                          />
                          <label
                            htmlFor="saveCard"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            Save card securely for future orders
                          </label>
                        </div>

                        <div className="flex items-center gap-4 pt-4">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Visa" className="h-8" />
                          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-8" />
                          <div className="flex items-center gap-2 text-sm text-muted-foreground ml-auto">
                            <ShieldCheck className="h-4 w-4" />
                            <span>256-bit SSL</span>
                          </div>
                        </div>

                        <Button
                          type="submit"
                          className="w-full bg-primary hover:bg-primary/90 text-white text-lg py-6 mt-6"
                          disabled={loading}
                        >
                          {loading ? 'Processing...' : 'Confirm Payment'}
                        </Button>
                      </form>
                    </TabsContent>

                    <TabsContent value="mobile" className="mt-0">
                      <div className="text-center py-12">
                        <p className="text-muted-foreground">Mobile money payment coming soon</p>
                      </div>
                    </TabsContent>

                    <TabsContent value="saved" className="mt-0">
                      <div className="text-center py-12">
                        <p className="text-muted-foreground">No saved cards yet</p>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>

              <div>
                <div className="bg-card rounded-2xl p-6 shadow-sm sticky top-24">
                  <h3 className="font-semibold text-lg mb-4">Order summary</h3>
                  
                  <div className="space-y-4 mb-6">
                    {cartItems.map((item) => (
                      <div key={item.variant.id} className="flex gap-3">
                        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={item.product.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&h=100&fit=crop'}
                            alt={item.product.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{item.product.title}</p>
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                          <p className="text-sm font-semibold mt-1">
                            {formatCurrency(((item.variant.sale_price_in_cents ?? item.variant.price_in_cents) * item.quantity))}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-4" />

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-medium">{formatCurrency(subtotal * 100)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Service fee</span>
                      <span className="font-medium">{formatCurrency(serviceFee * 100)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span>{formatCurrency(total * 100)}</span>
                    </div>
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

export default CheckoutPage;

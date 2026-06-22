import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Trash2, Plus, Minus, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BottomNav from '@/components/BottomNav.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';
import { useCart } from '@/hooks/useCart.jsx';
import { toast } from 'sonner';
import { formatCurrency } from '@/api/EcommerceApi';

const CartPage = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const { cartItems, updateQuantity, removeFromCart, clearCart, getCartTotalInCents } = useCart();

  const subtotal = getCartTotalInCents() / 100;
  const taxRate = 0.08;
  const tax = subtotal * taxRate;
  const serviceFee = 1.99;
  const total = subtotal + tax + serviceFee;

  const handleApplyPromo = () => {
    if (promoCode.trim()) {
      toast.success('Promo code applied');
    } else {
      toast.error('Please enter a promo code');
    }
  };

  const handleClearAll = () => {
    clearCart();
    toast.success('Cart cleared');
  };

  return (
    <>
      <Helmet>
        <title>Cart - Cyngatha Fresh</title>
        <meta name="description" content="Review your cart and proceed to checkout" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background pb-20 md:pb-0">
        <Header onCartOpen={() => setIsCartOpen(true)} />

        <div className="flex-1 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-2">Items in cart</h1>
              <p className="text-muted-foreground">
                {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
              </p>
            </div>

            {cartItems.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                  <ShieldCheck className="h-12 w-12 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
                <p className="text-muted-foreground mb-6">Add some delicious items to get started</p>
                <Link to="/menu">
                  <Button className="bg-primary hover:bg-primary/90 text-white">
                    Browse Menu
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.variant.id} className="bg-card rounded-2xl p-6 shadow-sm">
                      <div className="flex gap-4">
                        <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                          <img
                            src={item.product.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop'}
                            alt={item.product.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-semibold text-lg">{item.product.title}</h3>
                              {item.customization && (
                                <p className="text-sm text-muted-foreground">{item.customization}</p>
                              )}
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeFromCart(item.variant.id)}
                              className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 bg-muted rounded-lg p-1">
                              <Button
                                size="icon"
                                variant="ghost"
                                onClick={() => updateQuantity(item.variant.id, Math.max(1, item.quantity - 1))}
                                className="h-8 w-8"
                              >
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="w-8 text-center font-medium">{item.quantity}</span>
                              <Button
                                size="icon"
                                variant="ghost"
                                onClick={() => updateQuantity(item.variant.id, item.quantity + 1)}
                                className="h-8 w-8"
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                            <span className="text-xl font-bold">
                              {formatCurrency(((item.variant.sale_price_in_cents ?? item.variant.price_in_cents) * item.quantity))}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  <Button
                    variant="outline"
                    onClick={handleClearAll}
                    className="w-full text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    Clear All
                  </Button>
                </div>

                <div className="space-y-6">
                  <div className="bg-card rounded-2xl p-6 shadow-sm">
                    <h3 className="font-semibold text-lg mb-4">Promo code</h3>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="text-foreground"
                      />
                      <Button
                        onClick={handleApplyPromo}
                        className="bg-primary hover:bg-primary/90 text-white"
                      >
                        Apply
                      </Button>
                    </div>
                  </div>

                  <div className="bg-card rounded-2xl p-6 shadow-sm">
                    <h3 className="font-semibold text-lg mb-4">Order summary</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="font-medium">{formatCurrency(subtotal * 100)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Tax (8%)</span>
                        <span className="font-medium">{formatCurrency(tax * 100)}</span>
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

                    <Link to="/checkout">
                      <Button className="w-full mt-6 bg-primary hover:bg-primary/90 text-white text-lg py-6">
                        Checkout Now
                      </Button>
                    </Link>

                    <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                      <ShieldCheck className="h-4 w-4" />
                      <span>256-bit SSL Secure</span>
                    </div>

                    <div className="mt-4 text-center text-xs text-muted-foreground">
                      <Link to="/terms" className="hover:text-primary">Terms</Link>
                      {' · '}
                      <Link to="/privacy" className="hover:text-primary">Privacy</Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <Footer />
        <BottomNav />
        <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      </div>
    </>
  );
};

export default CartPage;

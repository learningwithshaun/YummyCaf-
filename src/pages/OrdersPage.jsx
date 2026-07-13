import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ClipboardList, Clock, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BottomNav from '@/components/BottomNav.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';
import { useOrders } from '@/hooks/useOrders.jsx';
import { formatCurrency } from '@/api/EcommerceApi';

const OrdersPage = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { orders } = useOrders();

  return (
    <>
      <Helmet><title>My Orders - Yummy Cafe</title><meta name="description" content="View your Yummy Cafe orders." /></Helmet>
      <div className="min-h-screen flex flex-col bg-background pb-20 md:pb-0">
        <Header onCartOpen={() => setIsCartOpen(true)} />
        <main className="flex-1 py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold tracking-tight">My orders</h1>
            <p className="mt-2 text-muted-foreground">View and track orders you have placed.</p>

            {orders.length === 0 ? (
              <div className="mt-10 border bg-card rounded-2xl p-10 text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10"><ClipboardList className="h-7 w-7 text-primary" /></div>
                <h2 className="text-xl font-semibold">No orders yet</h2>
                <p className="mt-2 text-muted-foreground">When you place an order, its details and receipt will appear here.</p>
                <Link to="/menu" className="inline-block mt-6"><Button className="bg-primary text-white hover:bg-primary/90">Browse menu</Button></Link>
              </div>
            ) : (
              <div className="mt-8 space-y-4">
                {orders.map((order) => (
                  <Link key={order.id} to={`/orders/${order.id}`} className="block bg-card border rounded-2xl p-5 sm:p-6 transition-shadow hover:shadow-md">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold">Order #{order.id}</p>
                        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground"><Clock className="h-4 w-4" />{new Date(order.createdAt).toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-3 text-right"><div><p className="capitalize text-sm font-medium text-primary">{order.status}</p><p className="font-semibold">{formatCurrency(order.totalInCents)}</p></div><ChevronRight className="h-5 w-5 text-muted-foreground" /></div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </main>
        <Footer /><BottomNav /><ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      </div>
    </>
  );
};

export default OrdersPage;

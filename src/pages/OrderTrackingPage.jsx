import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Check, Clock, Download, HelpCircle, MapPin, Package, Tag } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BottomNav from '@/components/BottomNav.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';
import { formatCurrency } from '@/api/EcommerceApi';
import { useOrders } from '@/hooks/useOrders.jsx';

const statusLabels = { received: 'Order received', preparing: 'Preparing order', ready: 'Ready for pickup', completed: 'Completed' };

const OrderTrackingPage = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { id } = useParams();
  const { getOrder } = useOrders();
  const order = getOrder(id);

  const downloadReceipt = () => {
    const receipt = [
      'YUMMY CAFE RECEIPT',
      `Order: ${order.id}`,
      `Placed: ${new Date(order.createdAt).toLocaleString()}`,
      '',
      'ITEMS',
      ...order.items.map((item) => `${item.quantity} x ${item.name} — ${formatCurrency(item.priceInCents * item.quantity)}`),
      '',
      `Subtotal: ${formatCurrency(order.subtotalInCents)}`,
      `Service fee: ${formatCurrency(order.serviceFeeInCents)}`,
      `Total: ${formatCurrency(order.totalInCents)}`,
      '',
      `Pickup: ${order.pickupLocation.name}`,
      'Thank you for ordering with Yummy Cafe!',
    ].join('\n');
    const receiptUrl = URL.createObjectURL(new Blob([receipt], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = receiptUrl;
    link.download = `yummy-cafe-receipt-${order.id}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(receiptUrl), 0);
    toast.success('Receipt downloaded');
  };

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header onCartOpen={() => setIsCartOpen(true)} />
        <main className="flex-1 flex items-center justify-center px-4"><div className="text-center"><h1 className="text-3xl font-bold">Order not found</h1><p className="mt-2 text-muted-foreground">This order does not exist in your account.</p><Link to="/orders" className="inline-block mt-6"><Button>View my orders</Button></Link></div></main>
        <Footer /><BottomNav /><ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      </div>
    );
  }

  const statusOrder = ['received', 'preparing', 'ready', 'completed'];
  const currentIndex = Math.max(statusOrder.indexOf(order.status), 0);
  const steps = [
    { label: 'Order received', icon: Check }, { label: 'Preparing', icon: Clock }, { label: 'Ready for pickup', icon: Package }, { label: 'Completed', icon: Check },
  ].map((step, index) => ({ ...step, status: index < currentIndex ? 'completed' : index === currentIndex ? 'active' : 'pending' }));

  return (
    <>
      <Helmet><title>{`Order ${order.id} - Yummy Cafe`}</title><meta name="description" content="Track your order status and pickup details" /></Helmet>
      <div className="min-h-screen flex flex-col bg-background pb-20 md:pb-0">
        <Header onCartOpen={() => setIsCartOpen(true)} />
        <main className="flex-1 py-12"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <section className="bg-card border rounded-2xl p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 mb-6"><div><h1 className="text-3xl font-bold mb-2">Order #{order.id}</h1><p className="text-muted-foreground">{new Date(order.createdAt).toLocaleString()}</p></div><div className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-medium capitalize">{statusLabels[order.status] || order.status}</div></div>
              <div className="bg-muted/50 rounded-xl p-6 mb-8"><div className="flex items-center gap-2 mb-2"><Clock className="h-5 w-5 text-primary" /><span className="font-semibold">Estimated pickup time</span></div><p className="text-2xl font-bold">Ready in {order.estimatedTime}</p></div>
              <div className="space-y-6">{steps.map((step, index) => { const Icon = step.icon; return <div key={step.label} className="flex items-start gap-4"><div className="relative"><div className={`w-12 h-12 rounded-full flex items-center justify-center ${step.status === 'completed' ? 'bg-primary text-white' : step.status === 'active' ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'}`}><Icon className="h-6 w-6" /></div>{index < steps.length - 1 && <div className={`absolute left-1/2 top-12 w-0.5 h-12 -translate-x-1/2 ${step.status === 'completed' ? 'bg-primary' : 'bg-muted'}`} />}</div><p className={`pt-2 font-semibold ${step.status === 'pending' ? 'text-muted-foreground' : ''}`}>{step.label}</p></div>; })}</div>
            </section>
            <section className="bg-card border rounded-2xl p-6 sm:p-8"><div className="flex items-center gap-2 mb-6"><MapPin className="h-5 w-5 text-primary" /><h2 className="text-xl font-semibold">Pickup location</h2></div><div className="space-y-2"><p className="font-semibold">{order.pickupLocation.name}</p><p className="text-muted-foreground">{order.pickupLocation.address}</p><p className="text-sm text-primary font-medium">{order.pickupLocation.kiosk}</p></div></section>
            <section className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-6"><div className="flex items-center gap-3"><div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shrink-0"><Tag className="h-6 w-6 text-white" /></div><div><p className="font-semibold text-lg">15% OFF your next order</p><p className="text-sm text-muted-foreground">Use code: FRESH15</p></div></div></section>
          </div>
          <aside><div className="bg-card border rounded-2xl p-6 sticky top-24 space-y-6"><div><h2 className="font-semibold text-lg mb-4">Order details</h2><div className="space-y-4">{order.items.map((item) => <div key={item.id} className="flex gap-3"><div className="w-16 h-16 rounded-lg overflow-hidden shrink-0"><img src={item.image} alt={item.name} className="w-full h-full object-cover" /></div><div className="flex-1 min-w-0"><p className="font-medium text-sm">{item.name}</p><p className="text-xs text-muted-foreground">{item.customization}</p><div className="flex items-center justify-between mt-1"><span className="text-xs text-muted-foreground">Qty: {item.quantity}</span><span className="text-sm font-semibold">{formatCurrency(item.priceInCents * item.quantity)}</span></div></div></div>)}</div></div><Separator /><div className="space-y-3"><div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span>{formatCurrency(order.subtotalInCents)}</span></div><div className="flex justify-between text-sm"><span className="text-muted-foreground">Service fee</span><span>{formatCurrency(order.serviceFeeInCents)}</span></div><Separator /><div className="flex justify-between text-lg font-bold"><span>Total</span><span>{formatCurrency(order.totalInCents)}</span></div></div><div className="space-y-3 pt-4"><Button variant="outline" className="w-full" onClick={downloadReceipt}><Download className="h-4 w-4 mr-2" />Download Receipt</Button><Link to="/help" className="block"><Button variant="outline" className="w-full"><HelpCircle className="h-4 w-4 mr-2" />Need Help?</Button></Link></div></div></aside>
        </div></div></main>
        <Footer /><BottomNav /><ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      </div>
    </>
  );
};

export default OrderTrackingPage;

import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { Bell, LogOut, Mail, MapPin, Save, User } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BottomNav from '@/components/BottomNav.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';

const ProfilePage = () => {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [pickupLocation, setPickupLocation] = useState(user?.pickupLocation || 'Main Campus Kiosk');
  const [notifications, setNotifications] = useState(user?.notifications ?? true);

  useEffect(() => {
    setName(user?.name || '');
    setEmail(user?.email || '');
    setPickupLocation(user?.pickupLocation || 'Main Campus Kiosk');
    setNotifications(user?.notifications ?? true);
  }, [user]);

  const initials = name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'U';

  const handleSubmit = (event) => {
    event.preventDefault();
    updateUser({ name: name.trim(), email: email.trim(), pickupLocation, notifications });
    toast.success('Profile saved successfully');
  };

  const handleLogout = () => {
    logout();
    toast.success('You have been signed out');
    navigate('/');
  };

  return (
    <>
      <Helmet>
        <title>My Profile - Yummy Cafe</title>
        <meta name="description" content="Manage your Yummy Cafe profile and preferences." />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background pb-20 md:pb-0">
        <Header onCartOpen={() => setIsCartOpen(true)} />

        <main className="flex-1 py-10 md:py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold tracking-tight">My profile</h1>
              <p className="mt-2 text-muted-foreground">Manage your account details and ordering preferences.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
              <aside className="bg-card border rounded-2xl p-6 h-fit">
                <div className="w-20 h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mb-4">
                  {initials}
                </div>
                <h2 className="text-xl font-semibold break-words">{name || 'Your account'}</h2>
                <p className="text-sm text-muted-foreground break-all mt-1">{email}</p>
                <div className="mt-6 pt-6 border-t text-sm text-muted-foreground">
                  <p>Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString(undefined, { month: 'long', year: 'numeric' }) : 'today'}</p>
                </div>
              </aside>

              <form onSubmit={handleSubmit} className="space-y-6">
                <section className="bg-card border rounded-2xl p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold">Personal details</h2>
                      <p className="text-sm text-muted-foreground">Your basic account information.</p>
                    </div>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="profile-name">Full name</Label>
                      <Input id="profile-name" value={name} onChange={(event) => setName(event.target.value)} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="profile-email">Email address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input id="profile-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="pl-9" required />
                      </div>
                    </div>
                  </div>
                </section>

                <section className="bg-card border rounded-2xl p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold">Pickup preference</h2>
                      <p className="text-sm text-muted-foreground">Used as the default for future orders.</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pickup-location">Preferred pickup location</Label>
                    <select id="pickup-location" value={pickupLocation} onChange={(event) => setPickupLocation(event.target.value)} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                      <option>Main Campus Kiosk</option>
                      <option>Library Kiosk</option>
                      <option>Sports Centre Kiosk</option>
                    </select>
                  </div>
                </section>

                <section className="bg-card border rounded-2xl p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Bell className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h2 className="font-semibold">Order notifications</h2>
                        <p className="text-sm text-muted-foreground">Get notified when your order is ready.</p>
                      </div>
                    </div>
                    <button type="button" role="switch" aria-checked={notifications} onClick={() => setNotifications((enabled) => !enabled)} className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${notifications ? 'bg-primary' : 'bg-muted-foreground/30'}`}>
                      <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${notifications ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                </section>

                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Button type="button" variant="ghost" className="text-destructive hover:text-destructive" onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </Button>
                  <Button type="submit" className="bg-primary text-white hover:bg-primary/90">
                    <Save className="mr-2 h-4 w-4" />
                    Save changes
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </main>

        <Footer />
        <BottomNav />
        <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      </div>
    </>
  );
};

export default ProfilePage;

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Mail, Lock, Eye, EyeOff, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { toast } from 'sonner';
import yummyCafeLogo from '@/assets/yummycafe_logo.svg';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(email, password);
      toast.success('Successfully logged in. Welcome back!');
      navigate('/menu');
    } catch (error) {
      toast.error(error.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Sign In - Cyngatha Fresh</title>
        <meta name="description" content="Sign in to your Cyngatha Fresh account" />
      </Helmet>

      <div className="min-h-screen flex flex-col lg:flex-row bg-background font-sans">
        
        {/* LEFT SIDE (50%) - Brand & Visual */}
        <div className="w-full lg:w-1/2 h-64 lg:h-screen relative flex flex-col justify-between p-8 lg:p-12 xl:p-16 overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?auto=format&fit=crop&w=1400&q=85" 
              alt="Fresh cafeteria salad bowl" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
          </div>

          {/* Top Logo */}
          <div className="relative z-10">
            <img src={yummyCafeLogo} alt="Yummy Cafe" className="h-14 w-auto rounded-lg bg-white/95 p-1.5 shadow-lg" />
          </div>

          {/* Middle Content - Hidden on very small screens to save space */}
          <div className="relative z-10 hidden sm:block mt-auto mb-16 lg:mb-24">
            <span className="inline-block text-primary font-bold tracking-widest uppercase text-sm mb-4">
              Fresh. Local. Sustainable.
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
              Fuel Your <span className="text-primary">Ambition.</span>
            </h1>
            <p className="text-lg text-white/80 max-w-md leading-relaxed">
              Premium campus dining that respects your time and nourishes your potential. 
              Order ahead, skip the line.
            </p>
          </div>

        </div>

        {/* RIGHT SIDE (50%) - Login Form */}
        <div className="w-full lg:w-1/2 flex flex-col relative px-6 py-10 sm:px-12 lg:px-16 xl:px-24 justify-center flex-1">
          
          {/* Theme Toggle */}
          <div className="absolute top-6 right-6 lg:top-8 lg:right-8">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="rounded-full w-10 h-10 text-muted-foreground hover:text-foreground"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>

          <div className="w-full max-w-md mx-auto">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2">Welcome Back</h2>
              <p className="text-muted-foreground">Enter your credentials to access your account.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-medium">Email or Student ID</Label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
                    <Mail className="h-5 w-5" />
                  </div>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@university.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-10 h-12 bg-input border-transparent text-foreground placeholder:text-muted-foreground focus-visible:ring-primary focus-visible:bg-background transition-all"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-foreground font-medium">Password</Label>
                  <a href="#forgot" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                    Forgot Password?
                  </a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
                    <Lock className="h-5 w-5" />
                  </div>
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pl-10 pr-10 h-12 bg-input border-transparent text-foreground placeholder:text-muted-foreground focus-visible:ring-primary focus-visible:bg-background transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center space-x-2 pt-1">
                <Checkbox id="remember" className="data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground border-muted-foreground" />
                <label
                  htmlFor="remember"
                  className="text-sm font-medium leading-none text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  Keep me logged in
                </label>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-md hover:shadow-lg transition-all active:scale-[0.98] mt-2"
              >
                {loading ? 'Authenticating...' : 'Log In'}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm font-medium text-foreground">
              Don't have an account?{' '}
              <Link to="/signup" className="text-primary hover:underline underline-offset-4">
                Sign Up
              </Link>
            </div>

          </div>

          {/* Footer Links */}
          <div className="w-full mt-12 flex items-center justify-center space-x-6 text-sm text-muted-foreground">
            <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <span className="w-1 h-1 rounded-full bg-border"></span>
            <Link to="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
            <span className="w-1 h-1 rounded-full bg-border"></span>
            <Link to="/help" className="hover:text-foreground transition-colors">Help Center</Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default LoginPage;

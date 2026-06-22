import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Mail, Lock, Eye, EyeOff, Moon, Sun, Star } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { toast } from 'sonner';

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
          <div className="relative z-10 flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <span className="font-bold text-2xl text-white tracking-tight">Cyngatha Fresh</span>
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

          {/* Bottom Social Proof */}
          <div className="relative z-10 hidden lg:flex items-center space-x-6">
            <div className="flex -space-x-4">
              <img className="w-12 h-12 rounded-full border-2 border-black object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" alt="Student" />
              <img className="w-12 h-12 rounded-full border-2 border-black object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop" alt="Student" />
              <img className="w-12 h-12 rounded-full border-2 border-black object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="Student" />
              <div className="w-12 h-12 rounded-full border-2 border-black bg-primary flex items-center justify-center text-white text-xs font-bold">
                +2k
              </div>
            </div>
            <div>
              <div className="flex items-center mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-white/90 font-medium text-sm">4.9/5 from students</p>
            </div>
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

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground font-semibold tracking-wider">
                  Or sign in with
                </span>
              </div>
            </div>

            {/* Social Logins */}
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="h-11 bg-background hover:bg-muted border-border text-foreground font-medium transition-colors">
                <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Google
              </Button>
              <Button variant="outline" className="h-11 bg-background hover:bg-muted border-border text-foreground font-medium transition-colors">
                <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.126 3.805 3.064 1.52-.061 2.096-.983 3.935-.983 1.838 0 2.453.983 3.974.95 1.583-.03 2.593-1.498 3.593-2.981 1.167-1.688 1.646-3.325 1.67-3.415-.04-.013-3.187-1.22-3.216-4.836-.026-3.033 2.47-4.484 2.583-4.553-1.442-2.115-3.684-2.404-4.502-2.454-1.921-.156-3.882 1.084-4.84 1.084v.06zm1.5-3.084c.83-.984 1.39-2.358 1.238-3.714-1.155.046-2.586.764-3.447 1.748-.77.842-1.42 2.25-1.238 3.585 1.293.1 2.628-.624 3.447-1.619z" />
                </svg>
                Apple
              </Button>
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

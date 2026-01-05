"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/theme-toggle";
import { FileText, Lock, BarChart3 } from "lucide-react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleGoogleSignIn = () => {
    // TODO: Implement Google OAuth
    console.log("Google sign in clicked");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement login
    console.log("Login submitted", { username, password });
  };

  return (
    <div className="min-h-screen relative flex overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.3),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.2),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(139,92,246,0.3),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(139,92,246,0.2),transparent_50%)]" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      
      <div className="absolute top-4 right-4 z-20">
        <ThemeToggle />
      </div>

      {/* Left Half - Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center pl-12 lg:pl-20 pr-0 py-12 relative z-10">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-3">
            <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent leading-tight">
              Zaatra
            </h1>
            <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 font-medium">
              Visa Application Management System
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-slate-700 dark:text-slate-300 font-medium text-sm">
                Username
              </Label>
              <Input
                id="username"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="h-12 border-slate-300 dark:border-slate-600 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-indigo-500 dark:focus:ring-indigo-400 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-700 dark:text-slate-300 font-medium text-sm">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 border-slate-300 dark:border-slate-600 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-indigo-500 dark:focus:ring-indigo-400 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm"
                required
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 text-base bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all font-semibold" 
              size="lg"
            >
              <Lock className="mr-2 h-4 w-4" />
              Sign In
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-200 dark:border-slate-700" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-transparent px-3 text-slate-500 dark:text-slate-400 font-medium">or</span>
            </div>
          </div>

          <div className="space-y-4">
            <Button
              onClick={handleGoogleSignIn}
              className="w-full h-12 text-base bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 border-2 border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 hover:border-slate-300 dark:hover:border-slate-500 shadow-md hover:shadow-lg transition-all font-medium"
              variant="outline"
            >
              <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Sign up with Google
            </Button>
            <p className="text-xs text-center text-slate-500 dark:text-slate-400">
              New users will be automatically registered.
            </p>
          </div>

          <p className="text-xs text-center text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-900/30 p-3 rounded-lg border border-slate-200/50 dark:border-slate-700/50 backdrop-blur-sm">
            <span className="font-medium">Default credentials:</span> admin / admin123
          </p>
        </div>
      </div>

      {/* Right Half - System Overview */}
      <div className="hidden md:flex w-1/2 flex-col justify-center items-center pl-0 pr-12 lg:pr-20 relative z-10">
        <div className="w-full max-w-lg space-y-8">
          <div className="space-y-6 pt-8">
            <div className="flex items-start gap-5 p-5 rounded-2xl bg-gradient-to-br from-blue-50/80 to-indigo-50/80 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200/50 dark:border-blue-800/30 hover:shadow-xl transition-all backdrop-blur-sm">
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg flex-shrink-0">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold mb-2 text-lg text-slate-900 dark:text-slate-100">Application Management</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Track and manage your visa applications in one place with real-time updates and comprehensive tracking.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-5 p-5 rounded-2xl bg-gradient-to-br from-purple-50/80 to-pink-50/80 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200/50 dark:border-purple-800/30 hover:shadow-xl transition-all backdrop-blur-sm">
              <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 text-white shadow-lg flex-shrink-0">
                <Lock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold mb-2 text-lg text-slate-900 dark:text-slate-100">Secure Authentication</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Sign in securely with your Google account or traditional credentials with enterprise-grade security.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-5 p-5 rounded-2xl bg-gradient-to-br from-emerald-50/80 to-teal-50/80 dark:from-emerald-950/30 dark:to-teal-950/30 border border-emerald-200/50 dark:border-emerald-800/30 hover:shadow-xl transition-all backdrop-blur-sm">
              <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg flex-shrink-0">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold mb-2 text-lg text-slate-900 dark:text-slate-100">Real-time Status</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Monitor application status and updates in real-time with instant notifications and detailed analytics.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-200/50 dark:border-slate-700/50 space-y-3">
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">System Status</a>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">Privacy Policy</a>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">Terms of Service</a>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">© {new Date().getFullYear()} Zaatra. All rights reserved.</p>
          </div>
        </div>
      </div>

      {/* Mobile View - Stacked Layout */}
      <div className="md:hidden w-full flex flex-col justify-center px-6 py-12 space-y-8 relative z-10">
        <div className="space-y-4 text-center">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Zaatra
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-medium">
            Visa Application Management System
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-blue-50/80 to-indigo-50/80 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200/50 dark:border-blue-800/30">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1 text-slate-900 dark:text-slate-100">Application Management</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Track and manage your visa applications in one place
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-purple-50/80 to-pink-50/80 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200/50 dark:border-purple-800/30">
            <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 text-white">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1 text-slate-900 dark:text-slate-100">Secure Authentication</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Sign in securely with your Google account or credentials
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-emerald-50/80 to-teal-50/80 dark:from-emerald-950/30 dark:to-teal-950/30 border border-emerald-200/50 dark:border-emerald-800/30">
            <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1 text-slate-900 dark:text-slate-100">Real-time Status</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Monitor application status and updates in real-time
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6 pt-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username-mobile" className="text-slate-700 dark:text-slate-300 font-medium">
                Username
              </Label>
              <Input
                id="username-mobile"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="h-12"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password-mobile" className="text-slate-700 dark:text-slate-300 font-medium">
                Password
              </Label>
              <Input
                id="password-mobile"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12"
                required
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 text-base bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold" 
            >
              <Lock className="mr-2 h-4 w-4" />
              Sign In
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-200 dark:border-slate-700" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-transparent px-3 text-slate-500 dark:text-slate-400">or</span>
            </div>
          </div>

          <div className="space-y-4">
            <Button
              onClick={handleGoogleSignIn}
              className="w-full h-12 text-base bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 border-2 border-slate-200 dark:border-slate-600"
              variant="outline"
            >
              <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Sign up with Google
            </Button>
            <p className="text-xs text-center text-slate-500 dark:text-slate-400">
              New users will be automatically registered.
            </p>
          </div>

          <p className="text-xs text-center text-slate-500 dark:text-slate-400">
            Default: admin / admin123
          </p>
        </div>
      </div>
    </div>
  );
}

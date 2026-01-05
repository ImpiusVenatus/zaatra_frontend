"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Dropdown, DropdownItem, DropdownSeparator } from "@/components/ui/dropdown";
import { RefreshCw, Plus, Bell, User, Settings, LogOut, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();

  const navItems = [
    { href: "/dashboard", label: "Transaction Status" },
    { href: "/application/new", label: "New Application" },
    { href: "/auto-deploy", label: "Auto Deploy" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-900/60 shadow-sm">
      <div className="container m-auto flex h-16 items-center justify-center px-4">
        <div className="flex items-center gap-8 w-full max-w-7xl">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity flex-shrink-0">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">VH</span>
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              VisaHub
            </span>
          </Link>
          
          {/* Navigation Menu */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg flex-shrink-0">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition-all",
                  pathname === item.href
                    ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button variant="ghost" size="icon" title="Refresh" className="hover:bg-slate-100 dark:hover:bg-slate-800">
              <RefreshCw className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" title="Notifications" className="hover:bg-slate-100 dark:hover:bg-slate-800 relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
            </Button>
            <Link href="/application/new">
              <Button className="hidden md:flex bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-md hover:shadow-lg transition-all">
                <Plus className="mr-2 h-4 w-4" />
                New Application
              </Button>
            </Link>
            
            {/* Avatar Dropdown */}
            <Dropdown
              trigger={
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-sm">
                    <span className="text-white font-semibold text-xs">VH</span>
                  </div>
                  <span className="hidden md:block text-sm font-medium text-slate-900 dark:text-slate-100">Admin</span>
                  <ChevronDown className="h-4 w-4 text-slate-600 dark:text-slate-400 hidden md:block" />
                </div>
              }
              align="right"
            >
              <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Admin User</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">admin@zaatra.com</p>
              </div>
              <DropdownItem>
                <Link href="/profile" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Profile
                </Link>
              </DropdownItem>
              <DropdownItem>
                <Link href="/settings" className="flex items-center gap-2">
                  <Settings className="h-4 w-4" />
                  Settings
                </Link>
              </DropdownItem>
              <DropdownSeparator />
              <DropdownItem
                onClick={() => {
                  // TODO: Implement logout
                  console.log("Logout clicked");
                }}
                className="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20"
              >
                <div className="flex items-center gap-2">
                  <LogOut className="h-4 w-4" />
                  Logout
                </div>
              </DropdownItem>
            </Dropdown>

            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}

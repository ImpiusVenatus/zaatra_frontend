"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Calendar, Link as LinkIcon, CheckCircle2, AlertCircle, Plus, Search, Filter, Download } from "lucide-react";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("checkout");
  const [selectedDate, setSelectedDate] = useState("Dec 11");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Header />
      
      <main className="container mx-auto px-4 py-8 space-y-6">
        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/20 dark:to-blue-900/10">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="p-3 rounded-xl bg-blue-500/10 dark:bg-blue-500/20">
                <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Working Date</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">05-01-2026</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow bg-gradient-to-br from-indigo-50 to-indigo-100/50 dark:from-indigo-950/20 dark:to-indigo-900/10">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="p-3 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/20">
                <LinkIcon className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Total BGDS</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">0</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/20 dark:to-emerald-900/10">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="p-3 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20">
                <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Total Files</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">0</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-5">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="Search by phone, email, or BGD..."
                  className="w-full pl-10 h-11 border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                <Select defaultValue="all-status" className="h-11 border-slate-200 dark:border-slate-700">
                  <option value="all-status">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                </Select>
                <Select defaultValue="all-locations" className="h-11 border-slate-200 dark:border-slate-700">
                  <option value="all-locations">All Locations</option>
                </Select>
                <Select defaultValue="all-visa-types" className="h-11 border-slate-200 dark:border-slate-700">
                  <option value="all-visa-types">All Visa Types</option>
                </Select>
                <Select defaultValue="all-agents" className="h-11 border-slate-200 dark:border-slate-700">
                  <option value="all-agents">All Agents</option>
                </Select>
                <Select defaultValue="50" className="h-11 border-slate-200 dark:border-slate-700">
                  <option value="50">50 per page</option>
                  <option value="100">100 per page</option>
                </Select>
                <Button variant="outline" className="h-11 border-slate-200 dark:border-slate-700">
                  <Filter className="mr-2 h-4 w-4" />
                  More Filters
                </Button>
                <Button variant="outline" className="h-11 border-slate-200 dark:border-slate-700">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs and Date Filters */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab("checkout")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeTab === "checkout"
                    ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                Checkout
              </button>
              <button
                onClick={() => setActiveTab("active")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeTab === "active"
                    ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                Active Files
              </button>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {["Dec 11", "Dec 10", "Dec 9", "Dec 8", "Dec 7", "Dec 6", "Dec 5", "Dec 4", "Dec 3"].map((date) => (
              <Button
                key={date}
                onClick={() => setSelectedDate(date)}
                variant={selectedDate === date ? "default" : "outline"}
                size="sm"
                className={`whitespace-nowrap transition-all ${
                  selectedDate === date
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-600 shadow-md"
                    : "border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700"
                }`}
              >
                {date}
              </Button>
            ))}
          </div>

          {/* Empty State */}
          <Card className="border-0 shadow-md border-dashed border-2 border-slate-200 dark:border-slate-700">
            <CardContent className="flex flex-col items-center justify-center py-20">
              <div className="rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 p-6 mb-6">
                <AlertCircle className="h-12 w-12 text-indigo-500 dark:text-indigo-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">No Transactions Yet</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-8 text-center max-w-md">
                Get started by creating your first visa application.
              </p>
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all"
              >
                <Plus className="mr-2 h-5 w-5" />
                Create New Application
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

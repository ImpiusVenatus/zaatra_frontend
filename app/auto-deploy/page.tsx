"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Rocket, CheckCircle2, XCircle, Loader2, RefreshCw, Server, Database } from "lucide-react";

export default function AutoDeployPage() {
  const [startIndex, setStartIndex] = useState(0);
  const [selectedTasks, setSelectedTasks] = useState<number[]>([]);
  const [isDeploying, setIsDeploying] = useState(false);

  const handleSelectFirst100 = () => {
    // TODO: Implement task selection
    setSelectedTasks(Array.from({ length: 100 }, (_, i) => i));
  };

  const handleClearSelection = () => {
    setSelectedTasks([]);
  };

  const handleDeploy = () => {
    setIsDeploying(true);
    // TODO: Implement deployment
    setTimeout(() => {
      setIsDeploying(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl space-y-6">
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl">
              <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:to-purple-500/20">
                <Rocket className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              Automatic Deployment
            </CardTitle>
            <CardDescription className="text-base text-slate-600 dark:text-slate-400">
              Automatically deploy tasks with sequential proxy assignment from CSV. Proxies are assigned based on CSV row order.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button 
                onClick={handleSelectFirst100} 
                disabled={isDeploying}
                variant="outline"
                className="border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Select First 100 Tasks
              </Button>
              <Button 
                variant="outline" 
                onClick={handleClearSelection} 
                disabled={isDeploying}
                className="border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Clear Selection
              </Button>
              <Button 
                onClick={handleDeploy} 
                disabled={isDeploying || selectedTasks.length === 0}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-md hover:shadow-lg transition-all"
              >
                {isDeploying ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Deploying...
                  </>
                ) : (
                  "Deploy Automatically"
                )}
              </Button>
              <Button 
                variant="outline" 
                disabled={isDeploying}
                className="border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                View Deployment Status
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/20 dark:to-blue-900/10">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <div className="p-2 rounded-lg bg-blue-500/10 dark:bg-blue-500/20">
                  <Server className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                Available Proxies
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">-</p>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow bg-gradient-to-br from-indigo-50 to-indigo-100/50 dark:from-indigo-950/20 dark:to-indigo-900/10">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <div className="p-2 rounded-lg bg-indigo-500/10 dark:bg-indigo-500/20">
                  <Database className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                Used Proxies
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">-</p>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/20 dark:to-purple-900/10">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <div className="p-2 rounded-lg bg-purple-500/10 dark:bg-purple-500/20">
                  <CheckCircle2 className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                Total Proxies
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">-</p>
            </CardContent>
          </Card>
        </div>

        {/* Start Index */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-5">
            <div className="space-y-2">
              <Label htmlFor="startIndex" className="text-slate-700 dark:text-slate-300 font-medium">
                Start From Index
              </Label>
              <Input
                id="startIndex"
                type="number"
                min="0"
                value={startIndex}
                onChange={(e) => setStartIndex(parseInt(e.target.value) || 0)}
                className="max-w-xs border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
              />
            </div>
          </CardContent>
        </Card>

        {/* Tasks Table */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">Tasks</CardTitle>
            <CardDescription className="text-slate-600 dark:text-slate-400">
              {selectedTasks.length > 0 
                ? `${selectedTasks.length} task(s) selected` 
                : "No tasks selected"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <th className="text-left p-4 font-semibold text-slate-700 dark:text-slate-300">SELECT</th>
                    <th className="text-left p-4 font-semibold text-slate-700 dark:text-slate-300">TASK ID</th>
                    <th className="text-left p-4 font-semibold text-slate-700 dark:text-slate-300">TASK NAME</th>
                    <th className="text-left p-4 font-semibold text-slate-700 dark:text-slate-300">DESCRIPTION</th>
                    <th className="text-left p-4 font-semibold text-slate-700 dark:text-slate-300">ASSIGNED PROXY</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedTasks.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-12 text-center">
                        <div className="flex flex-col items-center gap-4">
                          <div className="rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 p-6">
                            <XCircle className="h-12 w-12 text-indigo-500 dark:text-indigo-400" />
                          </div>
                          <div>
                            <p className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-1">No tasks available</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Select tasks to begin deployment</p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    selectedTasks.slice(0, 10).map((taskId) => (
                      <tr key={taskId} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors">
                        <td className="p-4">
                          <input
                            type="checkbox"
                            checked={true}
                            onChange={() => {}}
                            className="h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-indigo-600 focus:ring-indigo-500"
                          />
                        </td>
                        <td className="p-4 font-medium text-slate-900 dark:text-slate-100">{taskId + 1}</td>
                        <td className="p-4 text-slate-900 dark:text-slate-100">Task {taskId + 1}</td>
                        <td className="p-4 text-slate-600 dark:text-slate-400">
                          Placeholder description for Task {taskId + 1}
                        </td>
                        <td className="p-4">
                          <span className="text-slate-500 dark:text-slate-400">-</span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Switch } from "../ui/switch"
import { Droplets, Users, MessageSquare, TrendingUp, AlertTriangle, CheckCircle, Sun, Moon } from 'lucide-react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { useState, useEffect } from "react"

interface OverviewStats {
  totalFarmers: number
  activeRecommendations: number
  messagesSent: number
  systemAccuracy: number
  criticalAlerts: number
  successfulIrrigations: number
}

const mockStats: OverviewStats = {
  totalFarmers: 1247,
  activeRecommendations: 89,
  messagesSent: 2341,
  systemAccuracy: 94.2,
  criticalAlerts: 12,
  successfulIrrigations: 856,
}

// Enhanced realistic data for charts
const weeklyFarmersData = [
  { day: "Mon", farmers: 1180, active: 890 },
  { day: "Tue", farmers: 1195, active: 920 },
  { day: "Wed", farmers: 1210, active: 945 },
  { day: "Thu", farmers: 1225, active: 960 },
  { day: "Fri", farmers: 1235, active: 980 },
  { day: "Sat", farmers: 1240, active: 995 },
  { day: "Sun", farmers: 1247, active: 1010 },
]

const irrigationData = [
  { month: "Mar", successful: 720, failed: 45 },
  { month: "Apr", successful: 680, failed: 38 },
  { month: "May", successful: 790, failed: 52 },
  { month: "Jun", successful: 856, failed: 41 },
  { month: "Jul", successful: 920, failed: 35 },
  { month: "Aug", successful: 1050, failed: 48 },
]

const systemStatusData = [
  { name: "Operational", value: 85, color: "#10b981" },
  { name: "Warning", value: 12, color: "#f59e0b" },
  { name: "Critical", value: 3, color: "#ef4444" },
]

const accuracyTrend = [
  { time: "00:00", accuracy: 92.1 },
  { time: "04:00", accuracy: 93.5 },
  { time: "08:00", accuracy: 94.8 },
  { time: "12:00", accuracy: 94.2 },
  { time: "16:00", accuracy: 95.1 },
  { time: "20:00", accuracy: 93.9 },
]

export default function OverviewPage() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  return (
    <div className={`space-y-6 transition-colors duration-300 ${isDark ? "dark" : ""}`}>
      <div className="flex items-center justify-between">
        <h1 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
          System Overview
        </h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center space-x-2">
            <Sun className="h-4 w-4" />
            <Switch checked={isDark} onCheckedChange={setIsDark} className="data-[state=checked]:bg-green-600" />
            <Moon className="h-4 w-4" />
          </div>
          <Button className="bg-green-600 hover:bg-green-700">Generate Report</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-200" : "text-gray-700"}`}>
              Total Farmers
            </CardTitle>
            <Users className={`h-4 w-4 ${isDark ? "text-gray-400" : "text-muted-foreground"}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
              {mockStats.totalFarmers.toLocaleString()}
            </div>
            <p className="text-xs text-green-600 font-medium">+12% from last month</p>
            <div className="mt-4 h-20">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyFarmersData}>
                  <Line type="monotone" dataKey="farmers" stroke="#10b981" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-200" : "text-gray-700"}`}>
              Active Recommendations
            </CardTitle>
            <Droplets className={`h-4 w-4 ${isDark ? "text-gray-400" : "text-muted-foreground"}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
              {mockStats.activeRecommendations}
            </div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>Pending farmer action</p>
            <div className="mt-4 h-20">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyFarmersData}>
                  <Bar dataKey="active" fill="#10b981" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-200" : "text-gray-700"}`}>
              Messages Sent Today
            </CardTitle>
            <MessageSquare className={`h-4 w-4 ${isDark ? "text-gray-400" : "text-muted-foreground"}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
              {mockStats.messagesSent.toLocaleString()}
            </div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>SMS & App notifications</p>
            <div className="mt-2">
              <div className="flex justify-between text-xs mb-1">
                <span className={isDark ? "text-gray-400" : "text-gray-600"}>SMS: 1,890</span>
                <span className={isDark ? "text-gray-400" : "text-gray-600"}>App: 451</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: "81%" }}></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-200" : "text-gray-700"}`}>
              System Accuracy
            </CardTitle>
            <TrendingUp className={`h-4 w-4 ${isDark ? "text-gray-400" : "text-muted-foreground"}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
              {mockStats.systemAccuracy}%
            </div>
            <p className="text-xs text-green-600 font-medium">AI model performance</p>
            <div className="mt-4 h-20">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={accuracyTrend}>
                  <Line
                    type="monotone"
                    dataKey="accuracy"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={{ fill: "#10b981", strokeWidth: 2, r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-200" : "text-gray-700"}`}>
              Critical Alerts
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{mockStats.criticalAlerts}</div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>
              Require immediate attention
            </p>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-xs">
                <span className={isDark ? "text-gray-400" : "text-gray-600"}>Drought: 7</span>
                <span className={isDark ? "text-gray-400" : "text-gray-600"}>Equipment: 3</span>
                <span className={isDark ? "text-gray-400" : "text-gray-600"}>Other: 2</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-200" : "text-gray-700"}`}>
              Successful Irrigations
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{mockStats.successfulIrrigations}</div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>This month</p>
            <div className="mt-4 h-20">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={irrigationData.slice(-4)}>
                  <Bar dataKey="successful" fill="#10b981" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader>
            <CardTitle className={isDark ? "text-white" : "text-gray-900"}>
              Irrigation Success Rate (6 Months)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={irrigationData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#374151" : "#e5e7eb"} />
                  <XAxis dataKey="month" stroke={isDark ? "#9ca3af" : "#6b7280"} />
                  <YAxis stroke={isDark ? "#9ca3af" : "#6b7280"} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? "#1f2937" : "#ffffff",
                      border: `1px solid ${isDark ? "#374151" : "#e5e7eb"}`,
                      borderRadius: "8px",
                      color: isDark ? "#ffffff" : "#000000",
                    }}
                  />
                  <Bar dataKey="successful" fill="#10b981" name="Successful" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="failed" fill="#ef4444" name="Failed" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader>
            <CardTitle className={isDark ? "text-white" : "text-gray-900"}>System Health Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={systemStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {systemStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? "#1f2937" : "#ffffff",
                      border: `1px solid ${isDark ? "#374151" : "#e5e7eb"}`,
                      borderRadius: "8px",
                      color: isDark ? "#ffffff" : "#000000",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center space-x-6 mt-4">
              {systemStatusData.map((item, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                  <span className={`text-sm ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                    {item.name} ({item.value}%)
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader>
            <CardTitle className={isDark ? "text-white" : "text-gray-900"}>Recent Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  farmer: "Alemayehu Tadesse",
                  location: "Oromia, Adama",
                  action: "Irrigate 15L/m²",
                  time: "2 hours ago",
                  status: "pending",
                  moisture: "23%",
                },
                {
                  farmer: "Tigist Bekele",
                  location: "Amhara, Bahir Dar",
                  action: "No irrigation needed",
                  time: "4 hours ago",
                  status: "completed",
                  moisture: "67%",
                },
                {
                  farmer: "Dawit Haile",
                  location: "SNNP, Hawassa",
                  action: "Monitor soil moisture",
                  time: "6 hours ago",
                  status: "monitoring",
                  moisture: "45%",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-4 rounded-lg border ${
                    isDark ? "bg-gray-700 border-gray-600" : "bg-gray-50 border-gray-200"
                  }`}
                >
                  <div className="flex-1">
                    <p className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>{item.farmer}</p>
                    <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                      {item.location} • Soil: {item.moisture}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-medium ${isDark ? "text-gray-200" : "text-gray-800"}`}>
                      {item.action}
                    </p>
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          item.status === "completed"
                            ? "bg-green-100 text-green-800"
                            : item.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {item.status}
                      </span>
                      <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>{item.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader>
            <CardTitle className={isDark ? "text-white" : "text-gray-900"}>System Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  service: "Satellite Data Feed",
                  status: "operational",
                  uptime: "99.9%",
                  lastUpdate: "2 min ago",
                  responseTime: "120ms",
                },
                {
                  service: "Weather API",
                  status: "operational",
                  uptime: "99.7%",
                  lastUpdate: "1 min ago",
                  responseTime: "85ms",
                },
                {
                  service: "AI Model Service",
                  status: "operational",
                  uptime: "99.8%",
                  lastUpdate: "30 sec ago",
                  responseTime: "340ms",
                },
                {
                  service: "SMS Gateway",
                  status: "warning",
                  uptime: "97.2%",
                  lastUpdate: "5 min ago",
                  responseTime: "1.2s",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-4 rounded-lg border ${
                    isDark ? "bg-gray-700 border-gray-600" : "bg-gray-50 border-gray-200"
                  }`}
                >
                  <div className="flex-1">
                    <p className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>{item.service}</p>
                    <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                      Uptime: {item.uptime} • Response: {item.responseTime}
                    </p>
                  </div>
                  <div className="text-right">
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        item.status === "operational"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {item.status}
                    </div>
                    <p className={`text-xs mt-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>{item.lastUpdate}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

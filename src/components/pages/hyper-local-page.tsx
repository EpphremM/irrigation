"use client"

import { AlertDescription } from "../ui/alert"
import { AlertTitle } from "../ui/alert"
import { Alert } from "../ui/alert"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Switch } from "../ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import { Badge } from "../ui/badge"
import { Progress } from "../ui/progress"
import {
  CloudRain,
  Thermometer,
  Sun,
  RefreshCw,
  Zap,
  Cloud,
  Droplets,
  CheckCircle,
  AlertTriangle,
  Moon,
  TrendingUp,
  Wind,
} from "lucide-react"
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
  Area,
  AreaChart,
  Legend,
} from "recharts"
import { mockStandardForecast, mockHyperlocalForecast } from "../../lib/mock-data"
import type { HyperlocalWeatherPrediction } from "../../types/irrigation"

export default function HyperlocalWeatherPage() {
  const [isDark, setIsDark] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  const handleRefresh = async () => {
    setLoading(true)
    // Simulate data fetching/model inference
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setLoading(false)
  }

  const getWeatherIcon = (precipitationProbability: number) => {
    if (precipitationProbability > 60) return <CloudRain className="h-5 w-5 text-blue-600" />
    if (precipitationProbability > 30) return <Cloud className="h-5 w-5 text-gray-500" />
    return <Sun className="h-5 w-5 text-yellow-500" />
  }

  const getConfidenceBadge = (confidence: number) => {
    let colorClass = "bg-green-100 text-green-800"
    if (confidence < 70) {
      colorClass = "bg-yellow-100 text-yellow-800"
    } else if (confidence < 50) {
      colorClass = "bg-red-100 text-red-800"
    }
    return <Badge className={colorClass}>{confidence}%</Badge>
  }

  // Prepare comparison chart data
  const comparisonChartData = mockStandardForecast.map((standard, index) => {
    const hyperlocal = mockHyperlocalForecast[index]
    return {
      date: standard.date.split(" ")[0], // Get just the date part
      standardTemp: standard.tempMax,
      hyperlocalTemp: hyperlocal.tempMax,
      standardRain: standard.precipitationProbability,
      hyperlocalRain: hyperlocal.precipitationProbability,
      confidence: hyperlocal.modelConfidence,
    }
  })

  // ET comparison data
  const etComparisonData = mockStandardForecast.map((standard, index) => {
    const hyperlocal = mockHyperlocalForecast[index]
    return {
      date: standard.date.split(" ")[0],
      standardET: standard.evapotranspiration,
      hyperlocalET: hyperlocal.evapotranspiration,
      difference: hyperlocal.evapotranspiration - standard.evapotranspiration,
    }
  })

  const renderForecastTable = (title: string, forecastData: HyperlocalWeatherPrediction[]) => (
    <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
      <CardHeader>
        <CardTitle className={isDark ? "text-white" : "text-gray-900"}>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className={isDark ? "border-gray-700" : ""}>
                <TableHead className={isDark ? "text-gray-300" : ""}>Date</TableHead>
                <TableHead className={isDark ? "text-gray-300" : ""}>Weather</TableHead>
                <TableHead className={isDark ? "text-gray-300" : ""}>Max Temp (°C)</TableHead>
                <TableHead className={isDark ? "text-gray-300" : ""}>Min Temp (°C)</TableHead>
                <TableHead className={isDark ? "text-gray-300" : ""}>Rain Prob (%)</TableHead>
                <TableHead className={isDark ? "text-gray-300" : ""}>ET (mm)</TableHead>
                <TableHead className={isDark ? "text-gray-300" : ""}>Wind (km/h)</TableHead>
                {title.includes("Hyperlocal") && (
                  <TableHead className={isDark ? "text-gray-300" : ""}>Confidence</TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {forecastData.map((day, index) => (
                <TableRow key={index} className={isDark ? "border-gray-700 hover:bg-gray-700" : "hover:bg-gray-50"}>
                  <TableCell className={`font-medium ${isDark ? "text-gray-200" : ""}`}>{day.date}</TableCell>
                  <TableCell>{getWeatherIcon(day.precipitationProbability || 0)}</TableCell>
                  <TableCell className={isDark ? "text-gray-300" : ""}>{(day.tempMax || 0).toFixed(1)}</TableCell>
                  <TableCell className={isDark ? "text-gray-300" : ""}>{(day.tempMin || 0).toFixed(1)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={day.precipitationProbability || 0} className="w-20 h-2" />
                      <span className={isDark ? "text-gray-300" : ""}>{day.precipitationProbability || 0}%</span>
                    </div>
                  </TableCell>
                  <TableCell className={isDark ? "text-gray-300" : ""}>
                    {(day.evapotranspiration || 0).toFixed(1)}
                  </TableCell>
                  <TableCell className={isDark ? "text-gray-300" : ""}>{(day.windSpeed || 0).toFixed(1)}</TableCell>
                  {title.includes("Hyperlocal") && (
                    <TableCell>{getConfidenceBadge(day.modelConfidence || 0)}</TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className={`space-y-6 transition-colors duration-300 ${isDark ? "dark" : ""}`}>
      <div className="flex items-center justify-between">
        <h1 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
          Hyperlocal Weather Prediction
        </h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center space-x-2">
            <Sun className="h-4 w-4" />
            <Switch checked={isDark} onCheckedChange={setIsDark} className="data-[state=checked]:bg-green-600" />
            <Moon className="h-4 w-4" />
          </div>
          <Button onClick={handleRefresh} disabled={loading} className="bg-green-600 hover:bg-green-700">
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
            {loading ? "Updating..." : "Refresh Predictions"}
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-200" : ""}`}>Avg. Max Temp (AI)</CardTitle>
            <Thermometer className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isDark ? "text-white" : ""}`}>
              {(
                mockHyperlocalForecast.reduce((sum, day) => sum + day.tempMax, 0) / mockHyperlocalForecast.length
              ).toFixed(1)}
              °C
            </div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>Next 7 days</p>
            <div className="mt-2">
              <div className="flex items-center text-xs text-green-600">
                <TrendingUp className="h-3 w-3 mr-1" />
                +2.3°C vs standard API
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-200" : ""}`}>
              Avg. Rain Prob (AI)
            </CardTitle>
            <CloudRain className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isDark ? "text-white" : ""}`}>
              {(
                mockHyperlocalForecast.reduce((sum, day) => sum + day.precipitationProbability, 0) /
                mockHyperlocalForecast.length
              ).toFixed(0)}
              %
            </div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>Next 7 days</p>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${mockHyperlocalForecast.reduce((sum, day) => sum + day.precipitationProbability, 0) / mockHyperlocalForecast.length}%`,
                }}
              ></div>
            </div>
          </CardContent>
        </Card>

        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-200" : ""}`}>Avg. ET (AI)</CardTitle>
            <Droplets className="h-4 w-4 text-cyan-500" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isDark ? "text-white" : ""}`}>
              {(
                mockHyperlocalForecast.reduce((sum, day) => sum + day.evapotranspiration, 0) /
                mockHyperlocalForecast.length
              ).toFixed(1)}
              mm
            </div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>Next 7 days</p>
            <div className="mt-2">
              <div className="flex justify-between text-xs">
                <span className={isDark ? "text-gray-400" : "text-gray-600"}>Min: 3.2mm</span>
                <span className={isDark ? "text-gray-400" : "text-gray-600"}>Max: 6.8mm</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-200" : ""}`}>Model Confidence</CardTitle>
            <Zap className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isDark ? "text-white" : ""}`}>
              {(
                mockHyperlocalForecast.reduce((sum, day) => sum + day.modelConfidence, 0) /
                mockHyperlocalForecast.length
              ).toFixed(0)}
              %
            </div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>Average confidence</p>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${mockHyperlocalForecast.reduce((sum, day) => sum + day.modelConfidence, 0) / mockHyperlocalForecast.length}%`,
                }}
              ></div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Comparison Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Temperature Comparison */}
        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader>
            <CardTitle className={isDark ? "text-white" : "text-gray-900"}>Temperature Forecast Comparison</CardTitle>
            <p className={`text-sm ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>
              Standard API vs Hyperlocal AI predictions
            </p>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={comparisonChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#374151" : "#e5e7eb"} />
                  <XAxis dataKey="date" stroke={isDark ? "#9ca3af" : "#6b7280"} />
                  <YAxis stroke={isDark ? "#9ca3af" : "#6b7280"} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? "#1f2937" : "#ffffff",
                      border: `1px solid ${isDark ? "#374151" : "#e5e7eb"}`,
                      borderRadius: "8px",
                      color: isDark ? "#ffffff" : "#000000",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="standardTemp"
                    stroke="#6b7280"
                    strokeWidth={2}
                    name="Standard API"
                    strokeDasharray="5 5"
                  />
                  <Line
                    type="monotone"
                    dataKey="hyperlocalTemp"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="Hyperlocal AI"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Precipitation Comparison */}
        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader>
            <CardTitle className={isDark ? "text-white" : "text-gray-900"}>
              Precipitation Probability Comparison
            </CardTitle>
            <p className={`text-sm ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>
              Rainfall predictions across both models
            </p>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparisonChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#374151" : "#e5e7eb"} />
                  <XAxis dataKey="date" stroke={isDark ? "#9ca3af" : "#6b7280"} />
                  <YAxis stroke={isDark ? "#9ca3af" : "#6b7280"} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? "#1f2937" : "#ffffff",
                      border: `1px solid ${isDark ? "#374151" : "#e5e7eb"}`,
                      borderRadius: "8px",
                      color: isDark ? "#ffffff" : "#000000",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="standardRain" fill="#6b7280" name="Standard API" />
                  <Bar dataKey="hyperlocalRain" fill="#3b82f6" name="Hyperlocal AI" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ET Comparison Chart */}
      <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
        <CardHeader>
          <CardTitle className={isDark ? "text-white" : "text-gray-900"}>Evapotranspiration (ET) Comparison</CardTitle>
          <p className={`text-sm ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>
            Daily ET predictions showing the difference between standard and hyperlocal models
          </p>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={etComparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#374151" : "#e5e7eb"} />
                <XAxis dataKey="date" stroke={isDark ? "#9ca3af" : "#6b7280"} />
                <YAxis stroke={isDark ? "#9ca3af" : "#6b7280"} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? "#1f2937" : "#ffffff",
                    border: `1px solid ${isDark ? "#374151" : "#e5e7eb"}`,
                    borderRadius: "8px",
                    color: isDark ? "#ffffff" : "#000000",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="standardET"
                  stackId="1"
                  stroke="#6b7280"
                  fill="#6b7280"
                  fillOpacity={0.3}
                  name="Standard API"
                />
                <Area
                  type="monotone"
                  dataKey="hyperlocalET"
                  stackId="2"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.3}
                  name="Hyperlocal AI"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Forecast Comparison Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {renderForecastTable("Standard API Forecast", mockStandardForecast)}
        {renderForecastTable("Hyperlocal AI Forecast", mockHyperlocalForecast)}
      </div>

      {/* Prediction Insights */}
      <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
        <CardHeader>
          <CardTitle className={isDark ? "text-white" : "text-gray-900"}>Prediction Insights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert className={isDark ? "bg-gray-700 border-gray-600" : ""}>
            <CheckCircle className="h-4 w-4" />
            <AlertTitle className={isDark ? "text-white" : ""}>AI Model Performance</AlertTitle>
            <AlertDescription className={isDark ? "text-gray-300" : ""}>
              Our hyperlocal model shows a 5-10% improvement in precipitation prediction accuracy for this region
              compared to standard APIs, especially during transitional seasons. The model confidence averages{" "}
              {(
                mockHyperlocalForecast.reduce((sum, day) => sum + day.modelConfidence, 0) /
                mockHyperlocalForecast.length
              ).toFixed(0)}
              % across the forecast period.
            </AlertDescription>
          </Alert>

          <Alert variant="destructive" className={isDark ? "bg-red-900/20 border-red-800" : ""}>
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle className={isDark ? "text-white" : ""}>Potential Discrepancies</AlertTitle>
            <AlertDescription className={isDark ? "text-gray-300" : ""}>
              Note: On {mockHyperlocalForecast[3].date}, the AI model predicts significantly higher rainfall probability
              ({mockHyperlocalForecast[3].precipitationProbability}%) than the standard API (
              {mockStandardForecast[3].precipitationProbability}%). Farmers in this area should prepare for potential
              heavy showers and adjust irrigation schedules accordingly.
            </AlertDescription>
          </Alert>

          <Alert className={isDark ? "bg-blue-900/20 border-blue-800" : "bg-blue-50 border-blue-200"}>
            <Wind className="h-4 w-4" />
            <AlertTitle className={isDark ? "text-white" : ""}>Wind Pattern Analysis</AlertTitle>
            <AlertDescription className={isDark ? "text-gray-300" : ""}>
              Hyperlocal wind speed predictions show increased accuracy for micro-climate variations, particularly
              important for evapotranspiration calculations in precision irrigation systems.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  )
}

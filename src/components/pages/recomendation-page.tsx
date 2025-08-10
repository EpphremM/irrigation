"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Badge } from "../ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "../ui/alert"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Switch } from "../ui/switch"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog"
import { Progress } from "../ui/progress"
import {
  Droplets,
  AlertTriangle,
  CheckCircle,
  Clock,
  MapPin,
  Send,
  Eye,
  Brain,
  Loader2,
  Sun,
  Moon,
  Activity,
  TrendingUp,
  Thermometer,
  CloudRain,
  Sprout,
  BarChart3,
  RefreshCw,
  Download,
  Settings,
} from "lucide-react"
import type { IrrigationRecommendation } from "../../types/irrigation"
import * as tf from "@tensorflow/tfjs"

const mockRecommendations: IrrigationRecommendation[] = [
  {
    id: "1",
    farmerId: "farmer-1",
    location: "Oromia, Adama",
    cropType: "Teff",
    recommendationType: "irrigate",
    waterAmount: 15,
    confidence: 92,
    reasoning:
      "Soil moisture at 18% (critical). No rainfall expected for 5 days. Crop in flowering stage requires consistent moisture.",
    timestamp: new Date("2024-01-20T08:30:00"),
    status: "sent",
    date: "2024-01-20",
    waterDeficit: 10,
    soilMoisture: 0.18,
    irrigationNeed: 15,
    recommendation: "Irrigate 15.0 mm",
  },
  {
    id: "2",
    farmerId: "farmer-2",
    location: "Amhara, Bahir Dar",
    cropType: "Maize",
    recommendationType: "no_irrigation",
    confidence: 88,
    reasoning:
      "Soil moisture at 45% (adequate). Light rainfall expected tomorrow (8mm). Current moisture sufficient for vegetative stage.",
    timestamp: new Date("2024-01-20T08:45:00"),
    status: "acknowledged",
    date: "2024-01-20",
    waterDeficit: -5,
    soilMoisture: 0.45,
    irrigationNeed: 0,
    recommendation: "No irrigation needed",
  },
  {
    id: "3",
    farmerId: "farmer-3",
    location: "SNNP, Hawassa",
    cropType: "Coffee",
    recommendationType: "monitor",
    confidence: 76,
    reasoning: "Soil moisture at 35% (borderline). Weather forecast uncertain. Monitor closely for next 24 hours.",
    timestamp: new Date("2024-01-20T09:00:00"),
    status: "pending",
    date: "2024-01-20",
    waterDeficit: 2,
    soilMoisture: 0.35,
    irrigationNeed: 0,
    recommendation: "Monitor closely",
  },
  {
    id: "4",
    farmerId: "farmer-4",
    location: "Tigray, Mekelle",
    cropType: "Barley",
    recommendationType: "irrigate",
    waterAmount: 22,
    confidence: 95,
    reasoning:
      "Severe drought conditions detected. Soil moisture at 12% (critical). High temperature forecast for next 3 days.",
    timestamp: new Date("2024-01-20T09:15:00"),
    status: "pending",
    date: "2024-01-20",
    waterDeficit: 15,
    soilMoisture: 0.12,
    irrigationNeed: 22,
    recommendation: "Irrigate 22.0 mm",
  },
  {
    id: "5",
    farmerId: "farmer-5",
    location: "Oromia, Jimma",
    cropType: "Coffee",
    recommendationType: "no_irrigation",
    confidence: 91,
    reasoning: "Recent rainfall (15mm). Soil moisture at 58% (optimal). Coffee plants showing healthy growth.",
    timestamp: new Date("2024-01-20T09:30:00"),
    status: "acknowledged",
    date: "2024-01-20",
    waterDeficit: -8,
    soilMoisture: 0.58,
    irrigationNeed: 0,
    recommendation: "No irrigation needed",
  },
]

// Mock mapping for 22 output classes to human-readable recommendations
const predictionClassMap: string[] = [
  "No Irrigation Needed (Optimal Moisture)",
  "Light Irrigation (5-10mm)",
  "Moderate Irrigation (10-20mm)",
  "Heavy Irrigation (20-30mm)",
  "Monitor Soil Moisture Closely",
  "Check for Drainage Issues",
  "Consider Fertilization",
  "Pest/Disease Alert - Consult Expert",
  "Harvesting Window Approaching",
  "Prepare for Planting",
  "Adjust Sprinkler System",
  "Soil Testing Recommended",
  "High Humidity - Risk of Fungal Growth",
  "Low Temperature - Protect Crops",
  "High Wind - Secure Structures",
  "Drought Warning - Conserve Water",
  "Flood Warning - Ensure Drainage",
  "Optimal Growth Conditions",
  "Early Growth Stage - Light Watering",
  "Flowering Stage - Consistent Moisture",
  "Maturity Stage - Reduce Watering",
  "General Advisory - Stay Informed",
]

export default function RecommendationsPage() {
  const [selectedTab, setSelectedTab] = useState("all")
  const [isDark, setIsDark] = useState(false)
  const [selectedRecommendation, setSelectedRecommendation] = useState<IrrigationRecommendation | null>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isAIModalOpen, setIsAIModalOpen] = useState(false)
  const [model, setModel] = useState<tf.LayersModel | null>(null)
  const [predictionResult, setPredictionResult] = useState<{ classIndex: number; advice: string } | null>(null)
  const [isPredicting, setIsPredicting] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterLocation, setFilterLocation] = useState("all")

  // State for dynamic prediction inputs
  const [inputSoilMoisture, setInputSoilMoisture] = useState(0.35)
  const [inputPrecipitation, setInputPrecipitation] = useState(5)
  const [inputTemperature, setInputTemperature] = useState(25)
  const [inputCropType, setInputCropType] = useState("Teff")

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  useEffect(() => {
    async function loadModel() {
      try {
        const loadedModel = await tf.loadLayersModel("/models/model.json")
        setModel(loadedModel)
        console.log("TensorFlow.js model loaded successfully.")
      } catch (error) {
        console.error("Failed to load TensorFlow.js model:", error)
      }
    }
    loadModel()
  }, [])

  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case "irrigate":
        return <Droplets className="h-4 w-4 text-blue-600" />
      case "no_irrigation":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "monitor":
        return <Clock className="h-4 w-4 text-yellow-600" />
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-600" />
    }
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      sent: "bg-blue-100 text-blue-800 border-blue-200",
      acknowledged: "bg-green-100 text-green-800 border-green-200",
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
    }
    return variants[status as keyof typeof variants] || "bg-gray-100 text-gray-800"
  }

  const getPriorityColor = (type: string, confidence: number) => {
    if (type === "irrigate" && confidence > 90) return "border-l-red-500"
    if (type === "irrigate") return "border-l-orange-500"
    if (type === "monitor") return "border-l-yellow-500"
    return "border-l-green-500"
  }

  // Helper to encode recommendation data into 7 features for the model
  const encodeInput = (
    soilMoisture: number,
    precipitation: number,
    temperature: number,
    cropType: string,
  ): number[] => {
    const cropMap: Record<string, number> = {
      Teff: 0,
      Maize: 1,
      Coffee: 2,
      Barley: 3,
    }
    const crop = cropMap[cropType] ?? 0
    return [soilMoisture, precipitation, temperature, crop, 0, 0, 0]
  }

  const runDynamicPrediction = async () => {
    if (!model) {
      console.warn("Model not loaded yet.")
      setPredictionResult({ classIndex: -1, advice: "AI Model not loaded." })
      return
    }

    setIsPredicting(true)
    setPredictionResult(null)

    const inputArr = encodeInput(inputSoilMoisture, inputPrecipitation, inputTemperature, inputCropType)
    const inputTensor = tf.tensor2d([inputArr], [1, 7])

    try {
      const output = model.predict(inputTensor) as tf.Tensor
      const outputData = await output.data()
      const predictedClassIndex = outputData.indexOf(Math.max(...outputData))
      const predictedAdvice = predictionClassMap[predictedClassIndex] || "Unknown recommendation"

      setPredictionResult({ classIndex: predictedClassIndex, advice: predictedAdvice })
      console.log("Prediction run successfully. Predicted class:", predictedClassIndex, "Advice:", predictedAdvice)
    } catch (error) {
      console.error("Error during prediction:", error)
      setPredictionResult({ classIndex: -1, advice: `Error during prediction: ${error}` })
    } finally {
      setIsPredicting(false)
    }
  }

  const handleViewDetails = (recommendation: IrrigationRecommendation) => {
    setSelectedRecommendation(recommendation)
    setIsDetailModalOpen(true)
  }

  const filteredRecommendations = mockRecommendations.filter((rec) => {
    const matchesSearch =
      rec.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.cropType.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLocation = filterLocation === "all" || rec.location.includes(filterLocation)
    const matchesTab =
      selectedTab === "all" ||
      (selectedTab === "critical" && rec.recommendationType === "irrigate") ||
      (selectedTab === "pending" && rec.status === "pending")

    return matchesSearch && matchesLocation && matchesTab
  })

  const uniqueLocations = [...new Set(mockRecommendations.map((r) => r.location.split(",")[0]))]

  // Statistics
  const stats = {
    total: mockRecommendations.length,
    critical: mockRecommendations.filter((r) => r.recommendationType === "irrigate").length,
    pending: mockRecommendations.filter((r) => r.status === "pending").length,
    avgConfidence: Math.round(
      mockRecommendations.reduce((sum, r) => sum + r.confidence, 0) / mockRecommendations.length,
    ),
  }

  return (
    <div className={`space-y-6 transition-colors duration-300 ${isDark ? "dark" : ""}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            Irrigation Recommendations
          </h1>
          <p className={`text-sm mt-1 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            AI-powered irrigation recommendations for {stats.total} farms
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center space-x-2">
            <Sun className="h-4 w-4" />
            <Switch checked={isDark} onCheckedChange={setIsDark} className="data-[state=checked]:bg-green-600" />
            <Moon className="h-4 w-4" />
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button
              variant="outline"
              onClick={() => setIsAIModalOpen(true)}
              className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}
            >
              <Brain className="h-4 w-4 mr-2" />
              AI Prediction
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <Send className="h-4 w-4 mr-2" />
              Send All Pending
            </Button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} border-l-4 border-l-blue-500`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-600"}`}>
              Total Recommendations
            </CardTitle>
            <Droplets className="h-8 w-8 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{stats.total}</div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>Generated today</p>
          </CardContent>
        </Card>

        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} border-l-4 border-l-red-500`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-600"}`}>
              Critical Alerts
            </CardTitle>
            <AlertTriangle className="h-8 w-8 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.critical}</div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>
              Require immediate irrigation
            </p>
          </CardContent>
        </Card>

        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} border-l-4 border-l-yellow-500`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-600"}`}>
              Pending Actions
            </CardTitle>
            <Clock className="h-8 w-8 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>Awaiting farmer response</p>
          </CardContent>
        </Card>

        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} border-l-4 border-l-green-500`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-600"}`}>
              Avg. Confidence
            </CardTitle>
            <TrendingUp className="h-8 w-8 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.avgConfidence}%</div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>AI model accuracy</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-lg`}>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search by location or crop type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`${isDark ? "bg-gray-700 border-gray-600 text-white" : ""} focus:ring-2 focus:ring-green-500`}
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filterLocation}
                onChange={(e) => setFilterLocation(e.target.value)}
                className={`p-2 border rounded-lg ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"} focus:ring-2 focus:ring-green-500`}
              >
                <option value="all">All Regions</option>
                {uniqueLocations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
              <Button variant="outline" className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations Table */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className={`${isDark ? "bg-gray-800" : ""}`}>
          <TabsTrigger value="all" className={isDark ? "data-[state=active]:bg-gray-700" : ""}>
            All Recommendations ({mockRecommendations.length})
          </TabsTrigger>
          <TabsTrigger value="critical" className={isDark ? "data-[state=active]:bg-gray-700" : ""}>
            Critical Only ({stats.critical})
          </TabsTrigger>
          <TabsTrigger value="pending" className={isDark ? "data-[state=active]:bg-gray-700" : ""}>
            Pending Response ({stats.pending})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={selectedTab} className="space-y-4">
          <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-lg`}>
            <CardHeader>
              <CardTitle className={`flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                <BarChart3 className="h-5 w-5 text-green-600" />
                Irrigation Recommendations ({filteredRecommendations.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className={isDark ? "border-gray-700" : ""}>
                      <TableHead className={isDark ? "text-gray-300" : ""}>Location</TableHead>
                      <TableHead className={isDark ? "text-gray-300" : ""}>Crop</TableHead>
                      <TableHead className={isDark ? "text-gray-300" : ""}>Recommendation</TableHead>
                      <TableHead className={isDark ? "text-gray-300" : ""}>Confidence</TableHead>
                      <TableHead className={isDark ? "text-gray-300" : ""}>Status</TableHead>
                      <TableHead className={isDark ? "text-gray-300" : ""}>Time</TableHead>
                      <TableHead className={isDark ? "text-gray-300" : ""}>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRecommendations.map((rec) => (
                      <TableRow
                        key={rec.id}
                        className={`${isDark ? "border-gray-700 hover:bg-gray-700" : "hover:bg-gray-50"} border-l-4 ${getPriorityColor(rec.recommendationType, rec.confidence)}`}
                      >
                        <TableCell>
                          <div className="flex items-center">
                            <MapPin className="h-3 w-3 mr-2 text-gray-400" />
                            <span className={`font-medium ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                              {rec.location}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Sprout className="h-3 w-3 text-green-500" />
                            <span className={isDark ? "text-gray-300" : "text-gray-700"}>{rec.cropType}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getRecommendationIcon(rec.recommendationType)}
                            <div>
                              <span className={`capitalize font-medium ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                                {rec.recommendationType.replace("_", " ")}
                              </span>
                              {rec.waterAmount && (
                                <div className="text-xs text-blue-600 font-medium">
                                  {rec.waterAmount}mm water needed
                                </div>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={rec.confidence} className="w-16 h-2" />
                            <span className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                              {rec.confidence}%
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={`${getStatusBadge(rec.status)} border`}>
                            {rec.status.charAt(0).toUpperCase() + rec.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                          {rec.timestamp?.toLocaleTimeString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-1">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleViewDetails(rec)}
                              className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}
                            >
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}
                            >
                              <Send className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Recent Critical Alerts */}
      <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-lg`}>
        <CardHeader>
          <CardTitle className={`flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"}`}>
            <AlertTriangle className="h-5 w-5 text-red-500" />
            Recent Critical Alerts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockRecommendations
            .filter((rec) => rec.recommendationType === "irrigate")
            .slice(0, 3)
            .map((rec) => (
              <Alert
                key={rec.id}
                className={`${isDark ? "bg-red-900/20 border-red-800" : "border-red-200 bg-red-50"} border-l-4 border-l-red-500`}
              >
                <AlertTriangle className="h-4 w-4 text-red-500" />
                <AlertTitle className={isDark ? "text-white" : "text-gray-900"}>
                  Critical Irrigation Needed - {rec.location}
                </AlertTitle>
                <AlertDescription className={isDark ? "text-gray-300" : "text-gray-700"}>
                  {rec.reasoning}
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-green-500" />
                      <span>Confidence: {rec.confidence}%</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Droplets className="h-3 w-3 text-blue-500" />
                      <span>Water needed: {rec.waterAmount}mm</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Sprout className="h-3 w-3 text-green-500" />
                      <span>Crop: {rec.cropType}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Activity className="h-3 w-3 text-orange-500" />
                      <span>Soil: {Math.round(rec.soilMoisture * 100)}%</span>
                    </div>
                  </div>
                </AlertDescription>
              </Alert>
            ))}
        </CardContent>
      </Card>

      {/* Recommendation Detail Modal */}
      <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
        <DialogContent className={`max-w-3xl ${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <DialogHeader>
            <DialogTitle className={`flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"}`}>
              <Droplets className="h-5 w-5 text-blue-600" />
              Recommendation Details
            </DialogTitle>
          </DialogHeader>
          {selectedRecommendation && (
            <div className="space-y-6">
              {/* Header Info */}
              <div className={`p-4 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-50"}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className={`text-lg font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
                      {selectedRecommendation.location}
                    </h3>
                    <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                      {selectedRecommendation.cropType} • {selectedRecommendation.timestamp?.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <Badge className={`${getStatusBadge(selectedRecommendation.status)} border text-sm px-3 py-1`}>
                      {selectedRecommendation.status.charAt(0).toUpperCase() + selectedRecommendation.status.slice(1)}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Progress value={selectedRecommendation.confidence} className="w-20 h-2" />
                      <span className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                        {selectedRecommendation.confidence}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommendation Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                      Recommendation
                    </Label>
                    <div className="flex items-center gap-2 mt-1">
                      {getRecommendationIcon(selectedRecommendation.recommendationType)}
                      <span className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>
                        {selectedRecommendation.recommendation}
                      </span>
                    </div>
                  </div>

                  <div>
                    <Label className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                      Current Conditions
                    </Label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div className={`p-2 rounded ${isDark ? "bg-gray-700" : "bg-gray-100"}`}>
                        <div className="flex items-center gap-1">
                          <Droplets className="h-3 w-3 text-blue-500" />
                          <span className="text-xs">Soil Moisture</span>
                        </div>
                        <span className={`text-sm font-medium ${isDark ? "text-white" : "text-gray-900"}`}>
                          {Math.round(selectedRecommendation.soilMoisture * 100)}%
                        </span>
                      </div>
                      <div className={`p-2 rounded ${isDark ? "bg-gray-700" : "bg-gray-100"}`}>
                        <div className="flex items-center gap-1">
                          <Activity className="h-3 w-3 text-orange-500" />
                          <span className="text-xs">Water Deficit</span>
                        </div>
                        <span className={`text-sm font-medium ${isDark ? "text-white" : "text-gray-900"}`}>
                          {selectedRecommendation.waterDeficit}mm
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                      AI Reasoning
                    </Label>
                    <p className={`text-sm mt-1 ${isDark ? "text-gray-300" : "text-gray-700"} leading-relaxed`}>
                      {selectedRecommendation.reasoning}
                    </p>
                  </div>

                  {selectedRecommendation.waterAmount && (
                    <div>
                      <Label className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                        Irrigation Amount
                      </Label>
                      <div className="flex items-center gap-2 mt-1">
                        <Droplets className="h-4 w-4 text-blue-500" />
                        <span className={`text-lg font-bold text-blue-600`}>
                          {selectedRecommendation.waterAmount}mm
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}
                  >
                    <Send className="h-4 w-4 mr-1" />
                    Send to Farmer
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}
                  >
                    <Settings className="h-4 w-4 mr-1" />
                    Adjust Parameters
                  </Button>
                </div>
                <Button onClick={() => setIsDetailModalOpen(false)} className="bg-green-600 hover:bg-green-700">
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* AI Prediction Modal */}
      <Dialog open={isAIModalOpen} onOpenChange={setIsAIModalOpen}>
        <DialogContent className={`max-w-2xl ${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <DialogHeader>
            <DialogTitle className={`flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"}`}>
              <Brain className="h-5 w-5 text-purple-600" />
              AI Prediction Engine
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            {/* Input Parameters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className={isDark ? "text-gray-300" : "text-gray-700"}>
                  Soil Moisture ({Math.round(inputSoilMoisture * 100)}%)
                </Label>
                <Input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={inputSoilMoisture}
                  onChange={(e) => setInputSoilMoisture(Number.parseFloat(e.target.value))}
                  className={isDark ? "bg-gray-700 border-gray-600" : ""}
                />
              </div>

              <div className="space-y-2">
                <Label className={isDark ? "text-gray-300" : "text-gray-700"}>
                  Expected Precipitation ({inputPrecipitation}mm)
                </Label>
                <Input
                  type="range"
                  min="0"
                  max="50"
                  step="1"
                  value={inputPrecipitation}
                  onChange={(e) => setInputPrecipitation(Number.parseInt(e.target.value))}
                  className={isDark ? "bg-gray-700 border-gray-600" : ""}
                />
              </div>

              <div className="space-y-2">
                <Label className={isDark ? "text-gray-300" : "text-gray-700"}>Temperature ({inputTemperature}°C)</Label>
                <Input
                  type="range"
                  min="10"
                  max="45"
                  step="1"
                  value={inputTemperature}
                  onChange={(e) => setInputTemperature(Number.parseInt(e.target.value))}
                  className={isDark ? "bg-gray-700 border-gray-600" : ""}
                />
              </div>

              <div className="space-y-2">
                <Label className={isDark ? "text-gray-300" : "text-gray-700"}>Crop Type</Label>
                <select
                  value={inputCropType}
                  onChange={(e) => setInputCropType(e.target.value)}
                  className={`w-full p-2 border rounded-lg ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}
                >
                  <option value="Teff">Teff</option>
                  <option value="Maize">Maize</option>
                  <option value="Coffee">Coffee</option>
                  <option value="Barley">Barley</option>
                </select>
              </div>
            </div>

            {/* Environmental Preview */}
            <div className={`p-4 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-50"}`}>
              <h4 className={`font-medium mb-3 ${isDark ? "text-white" : "text-gray-900"}`}>
                Environmental Conditions
              </h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-blue-500" />
                  <span className={`text-sm ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                    {Math.round(inputSoilMoisture * 100)}% Moisture
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CloudRain className="h-4 w-4 text-blue-600" />
                  <span className={`text-sm ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                    {inputPrecipitation}mm Rain
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Thermometer className="h-4 w-4 text-orange-500" />
                  <span className={`text-sm ${isDark ? "text-gray-300" : "text-gray-700"}`}>{inputTemperature}°C</span>
                </div>
              </div>
            </div>

            {/* Prediction Result */}
            {predictionResult && (
              <div
                className={`p-4 rounded-lg border ${isDark ? "bg-gray-700 border-gray-600" : "bg-green-50 border-green-200"}`}
              >
                <h4 className={`font-medium mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>AI Recommendation</h4>
                <p className={`text-sm ${isDark ? "text-gray-300" : "text-gray-700"}`}>{predictionResult.advice}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
              <Button
                onClick={runDynamicPrediction}
                disabled={isPredicting}
                className="bg-purple-600 hover:bg-purple-700"
              >
                {isPredicting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Brain className="h-4 w-4 mr-2" />
                    Generate Prediction
                  </>
                )}
              </Button>
              <Button
                onClick={() => setIsAIModalOpen(false)}
                variant="outline"
                className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}
              >
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

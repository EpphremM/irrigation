"use client"

import { useState, useEffect, useMemo, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Badge } from "../ui/badge"
import { Switch } from "../ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Alert, AlertDescription, AlertTitle } from "../ui/alert"
import { Progress } from "../ui/progress"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog"
import {
  CloudRain,
  Thermometer,
  RefreshCw,
  AlertTriangle,
  Droplets,
  Sun,
  Cloud,
  MessageSquare,
  Loader2,
  CheckCircle,
  XCircle,
  Send,
  Moon,
  Users,
  MapPin,
  Sprout,
  Activity,
  TrendingUp,
  Calendar,
  Clock,
  Wind,
  Eye,
  Settings,
  Download,
  Bell,
} from "lucide-react"
import type { WeatherForecast, IrrigationRecommendation, Farmer } from "../../types/irrigation"
import { sendSmsRecommendation } from "../../lib/send-sms"
import { StableFarmVisualization } from "./3d"

const mockLocations = [
  { name: "Addis Ababa", latitude: 9.03, longitude: 38.74, cropType: "Mixed" },
  { name: "Bahir Dar", latitude: 11.59, longitude: 37.39, cropType: "Rice" },
  { name: "Adama", latitude: 8.55, longitude: 39.29, cropType: "Maize" },
  { name: "Hawassa", latitude: 7.0477, longitude: 38.4958, cropType: "Coffee" },
  { name: "Mekelle", latitude: 13.49, longitude: 39.47, cropType: "Teff" },
  { name: "Afar", latitude: 12.1056, longitude: 40.6347, cropType: "Cotton" },
  { name: "Borena", latitude: 9.0054, longitude: 38.7636, cropType: "Teff" },
]

// Crop specific water requirements (mm per day)
const cropWaterRequirements: { [key: string]: number } = {
  Mixed: 5,
  Rice: 8,
  Maize: 6,
  Coffee: 4,
  Teff: 5,
  Cotton: 7,
  Wheat: 5.5,
  Barley: 4.5,
}

const mockFarmers: Farmer[] = [
  {
    id: "1",
    name: "Alemayehu Tadesse",
    phoneNumber: "+251938413473",
    location: {
      latitude: 9.0054,
      longitude: 38.7636,
      region: "Oromia",
      woreda: "Adama",
    },
    crops: ["Teff", "Maize"],
    farmSize: 2.5,
    preferredLanguage: "amharic",
    registrationDate: new Date("2024-01-15"),
    primaryCrop: "Teff",
  },
  {
    id: "2",
    name: "Tigist Bekele",
    phoneNumber: "+251922345678",
    location: {
      latitude: 11.5942,
      longitude: 37.3914,
      region: "Amhara",
      woreda: "Bahir Dar",
    },
    crops: ["Wheat", "Barley"],
    farmSize: 1.8,
    preferredLanguage: "amharic",
    registrationDate: new Date("2024-01-10"),
    primaryCrop: "Wheat",
  },
  {
    id: "3",
    name: "Dawit Haile",
    phoneNumber: "+251933456789",
    location: {
      latitude: 7.0621,
      longitude: 38.2085,
      region: "SNNP",
      woreda: "Hawassa",
    },
    crops: ["Coffee"],
    farmSize: 3.2,
    preferredLanguage: "english",
    registrationDate: new Date("2024-01-05"),
    primaryCrop: "Coffee",
  },
]

export default function WeatherForecastPage() {
  const [weatherData, setWeatherData] = useState<WeatherForecast | null>(null)
  const [irrigationData, setIrrigationData] = useState<IrrigationRecommendation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedLocation, setSelectedLocation] = useState(mockLocations[0])
  const [selectedFarmer, setSelectedFarmer] = useState<Farmer | null>(null)
  const [isDark, setIsDark] = useState(false)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [selectedDay, setSelectedDay] = useState<any>(null)
  const [sendingStatus, setSendingStatus] = useState<
    Map<string, { status: "idle" | "sending" | "success" | "error"; message: string }>
  >(new Map())
  const [isBulkSending, setIsBulkSending] = useState(false)
  const [lastAutomatedSendDate, setLastAutomatedSendDate] = useState<string | null>(null)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  const fetchWeatherData = async (location: (typeof mockLocations)[0]) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,shortwave_radiation_sum,et0_fao_evapotranspiration&hourly=soil_moisture_0_to_10cm&timezone=Africa/Addis_Ababa`,
      )

      if (!response.ok) {
        throw new Error(`Failed to fetch weather data: ${response.statusText}`)
      }

      const result = await response.json()
      const mappedData: WeatherForecast = {
        latitude: result.latitude,
        longitude: result.longitude,
        elevation: result.elevation,
        timezone: result.timezone,
        daily: result.daily.time.map((time: string, index: number) => ({
          date: time,
          temperatureMax: result.daily.temperature_2m_max[index],
          temperatureMin: result.daily.temperature_2m_min[index],
          precipitationSum: result.daily.precipitation_sum[index],
          windSpeedMax: result.daily.wind_speed_10m_max[index],
          radiationSum: result.daily.shortwave_radiation_sum[index],
          evapotranspiration: result.daily.et0_fao_evapotranspiration[index],
        })),
        hourly: result.hourly.time.map((time: string, index: number) => ({
          time: time,
          soilMoisture: result.hourly.soil_moisture_0_to_10cm[index],
        })),
      }

      setWeatherData(mappedData)
      generateIrrigationRecommendations(mappedData, location.cropType)
    } catch (err: any) {
      setError(err.message)
      console.error("Error fetching weather data:", err)
    } finally {
      setLoading(false)
    }
  }

  const generateIrrigationRecommendations = (weatherData: WeatherForecast, cropType: string) => {
    const recommendations: IrrigationRecommendation[] = []
    const dailyWaterRequirement = cropWaterRequirements[cropType] || 5

    weatherData.daily.forEach((day, index) => {
      const waterDeficit = day.evapotranspiration - day.precipitationSum
      const dayStart = new Date(day.date).setHours(0, 0, 0, 0)
      const dayEnd = new Date(day.date).setHours(23, 59, 59, 999)

      const hourlyDataForDay = weatherData.hourly.filter((hour) => {
        const hourTime = new Date(hour.time).getTime()
        return hourTime >= dayStart && hourTime <= dayEnd
      })

      const avgSoilMoisture =
        hourlyDataForDay.length > 0
          ? hourlyDataForDay.reduce((sum, hour) => sum + hour.soilMoisture, 0) / hourlyDataForDay.length
          : 0.5

      let irrigationNeed = 0
      let recommendationText = "No irrigation needed"

      if (waterDeficit > 0 && avgSoilMoisture < 0.3) {
        irrigationNeed = Math.max(0, waterDeficit)
        recommendationText = `Irrigate ${irrigationNeed.toFixed(1)} mm`
      }

      if (day.precipitationSum > 10) {
        irrigationNeed = 0
        recommendationText = "Heavy rain expected - no irrigation needed"
      }

      recommendations.push({
        date: day.date,
        waterDeficit: waterDeficit,
        soilMoisture: avgSoilMoisture,
        irrigationNeed: irrigationNeed,
        recommendation: recommendationText,
        cropType: cropType,
      })
    })

    setIrrigationData(recommendations)
  }

  useEffect(() => {
    fetchWeatherData(selectedLocation)
  }, [selectedLocation])

  const handleLocationChange = (locationName: string) => {
    const newLocation = mockLocations.find((loc) => loc.name === locationName)
    if (newLocation) {
      setSelectedLocation(newLocation)
      setSelectedFarmer(null)
    }
  }

  const handleFarmerSelect = (farmer: Farmer) => {
    setSelectedFarmer(farmer)
    const farmerLocation = mockLocations.find(
      (loc) => loc.latitude === farmer.location.latitude && loc.longitude === farmer.location.longitude,
    )
    if (farmerLocation) {
      setSelectedLocation({ ...farmerLocation, cropType: farmer.primaryCrop })
    } else {
      setSelectedLocation({
        name: farmer.location.region,
        latitude: farmer.location.latitude,
        longitude: farmer.location.longitude,
        cropType: farmer.primaryCrop,
      })
    }
  }

  const calculateAverage = useMemo(() => {
    return (key: "temperatureMax" | "temperatureMin" | "precipitationSum" | "windSpeedMax" | "evapotranspiration") => {
      if (!weatherData || weatherData.daily.length === 0) return 0
      const sum = weatherData.daily.reduce((acc, day) => acc + day[key], 0)
      return (sum / weatherData.daily.length).toFixed(1)
    }
  }, [weatherData])

  const getWeatherIcon = (day: any) => {
    if (day.precipitationSum > 5) return <CloudRain className="h-5 w-5 text-blue-500" />
    if (day.radiationSum > 20) return <Sun className="h-5 w-5 text-yellow-500" />
    return <Cloud className="h-5 w-5 text-gray-400" />
  }

  const formatMessageForSMS = (farmer: Farmer, recommendation: IrrigationRecommendation): string => {
    const farmerName = farmer.name.split(" ")[0]
    const cropType = recommendation.cropType
    if (recommendation.recommendation.includes("no irrigation")) {
      return `Dear ${farmerName}, no irrigation needed today for your ${cropType} crops. ${recommendation.recommendation}`
    }
    return `Dear ${farmerName}, today's irrigation advice for your ${cropType} crops: ${recommendation.recommendation}. Soil moisture: ${(recommendation.soilMoisture * 100).toFixed(1)}%`
  }

  const handleSendAdvice = useCallback(
    async (farmer: Farmer, isAutomated = false) => {
      setSendingStatus((prev) => new Map(prev).set(farmer.id, { status: "sending", message: "Sending..." }))

      const today = new Date().toISOString().split("T")[0]
      const todayRecommendation = irrigationData.find((rec) => rec.date === today)

      if (!todayRecommendation) {
        setSendingStatus((prev) =>
          new Map(prev).set(farmer.id, {
            status: "error",
            message: `No recommendation for ${farmer.name} today.`,
          }),
        )
        setTimeout(() => {
          setSendingStatus((prev) => new Map(prev).set(farmer.id, { status: "idle", message: "" }))
        }, 3000)
        return false
      }

      const message = formatMessageForSMS(farmer, todayRecommendation)
      const result = await sendSmsRecommendation(farmer.phoneNumber, message)

      if (result.success) {
        setSendingStatus((prev) =>
          new Map(prev).set(farmer.id, { status: "success", message: `Advice sent to ${farmer.name}!` }),
        )
        if (isAutomated) {
          localStorage.setItem("lastAutomatedSendDate", today)
          setLastAutomatedSendDate(today)
        }
        return true
      } else {
        setSendingStatus((prev) =>
          new Map(prev).set(farmer.id, {
            status: "error",
            message: `Failed to send to ${farmer.name}: ${result.error}`,
          }),
        )
        return false
      }
    },
    [irrigationData],
  )

  const handleSendAllAdvice = async () => {
    setIsBulkSending(true)
    let allSentSuccessfully = true

    for (const farmer of mockFarmers) {
      const farmerLocation = mockLocations.find(
        (loc) => loc.latitude === farmer.location.latitude && loc.longitude === farmer.location.longitude,
      )
      if (farmerLocation) {
        setSelectedLocation({ ...farmerLocation, cropType: farmer.primaryCrop })
      } else {
        setSelectedLocation({
          name: farmer.location.region,
          latitude: farmer.location.latitude,
          longitude: farmer.location.longitude,
          cropType: farmer.primaryCrop,
        })
      }

      await fetchWeatherData(selectedLocation)
      const sent = await handleSendAdvice(farmer, true)
      if (!sent) {
        allSentSuccessfully = false
      }
    }

    setIsBulkSending(false)
    if (allSentSuccessfully) {
      alert("All recommendations sent successfully!")
    } else {
      alert("Some recommendations failed to send. Check individual statuses.")
    }
  }

  const handleViewDayDetails = (day: any, irrigationInfo: IrrigationRecommendation) => {
    setSelectedDay({ ...day, ...irrigationInfo })
    setIsDetailModalOpen(true)
  }

  useEffect(() => {
    const storedDate = localStorage.getItem("lastAutomatedSendDate")
    setLastAutomatedSendDate(storedDate)
    const today = new Date().toISOString().split("T")[0]
    if (!storedDate || storedDate !== today) {
      const hasSentInSession = sessionStorage.getItem("hasAutomatedSentToday") === "true"
      if (!hasSentInSession) {
        setTimeout(() => {
          handleSendAllAdvice()
          sessionStorage.setItem("hasAutomatedSentToday", "true")
        }, 1000)
      }
    }
  }, [])

  // Statistics
  const stats = useMemo(() => {
    if (!weatherData || !irrigationData.length) return null

    return {
      totalRainfall: weatherData.daily.reduce((sum, day) => sum + day.precipitationSum, 0),
      avgTemperature: weatherData.daily.reduce((sum, day) => sum + day.temperatureMax, 0) / weatherData.daily.length,
      irrigationDays: irrigationData.filter((day) => day.irrigationNeed > 0).length,
      totalIrrigation: irrigationData.reduce((sum, day) => sum + day.irrigationNeed, 0),
    }
  }, [weatherData, irrigationData])

  return (
    <div className={`space-y-6 transition-colors duration-300 ${isDark ? "dark" : ""}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <StableFarmVisualization />
          <div>
            <h1 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
              Weather Forecast & Irrigation Planner
            </h1>
            <p className={`text-sm mt-1 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              AI-powered irrigation planning for {selectedLocation.name} • {selectedLocation.cropType} crops
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center space-x-2">
            <Sun className="h-4 w-4" />
            <Switch checked={isDark} onCheckedChange={setIsDark} className="data-[state=checked]:bg-green-600" />
            <Moon className="h-4 w-4" />
          </div>
          <div className="flex space-x-2">
            <Select value={selectedLocation.name} onValueChange={handleLocationChange}>
              <SelectTrigger className={`w-48 ${isDark ? "bg-gray-700 border-gray-600 text-white" : ""}`}>
                <SelectValue placeholder="Select Location" />
              </SelectTrigger>
              <SelectContent className={isDark ? "bg-gray-700 border-gray-600" : ""}>
                {mockLocations.map((loc) => (
                  <SelectItem key={loc.name} value={loc.name} className={isDark ? "text-white hover:bg-gray-600" : ""}>
                    {loc.name} ({loc.cropType})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              onClick={() => fetchWeatherData(selectedLocation)}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Refresh Forecast
            </Button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="text-center py-12">
          <RefreshCw className="h-12 w-12 animate-spin text-green-500 mx-auto" />
          <p className={`mt-4 text-lg ${isDark ? "text-gray-300" : "text-gray-600"}`}>Loading weather data...</p>
          <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
            Fetching forecast for {selectedLocation.name}
          </p>
        </div>
      )}

      {error && (
        <Alert variant="destructive" className={isDark ? "bg-red-900/20 border-red-800" : ""}>
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle className={isDark ? "text-white" : ""}>Error</AlertTitle>
          <AlertDescription className={isDark ? "text-gray-300" : ""}>
            Failed to load weather data: {error}
          </AlertDescription>
        </Alert>
      )}

      {weatherData && stats && (
        <>
          {/* Enhanced Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card
              className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} border-l-4 border-l-red-500 shadow-lg`}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                  Avg. Max Temperature
                </CardTitle>
                <Thermometer className="h-8 w-8 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                  {stats.avgTemperature.toFixed(1)}°C
                </div>
                <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>Next 7 days</p>
                <div className="mt-2">
                  <Progress value={(stats.avgTemperature / 40) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card
              className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} border-l-4 border-l-blue-500 shadow-lg`}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                  Total Expected Rainfall
                </CardTitle>
                <CloudRain className="h-8 w-8 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                  {stats.totalRainfall.toFixed(1)} mm
                </div>
                <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>Next 7 days</p>
                <div className="mt-2">
                  <Progress value={Math.min(100, (stats.totalRainfall / 50) * 100)} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card
              className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} border-l-4 border-l-cyan-500 shadow-lg`}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                  Irrigation Required
                </CardTitle>
                <Droplets className="h-8 w-8 text-cyan-500" />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                  {stats.totalIrrigation.toFixed(1)} mm
                </div>
                <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>
                  {stats.irrigationDays} days need irrigation
                </p>
                <div className="mt-2">
                  <Progress value={(stats.irrigationDays / 7) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card
              className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} border-l-4 border-l-green-500 shadow-lg`}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                  Current Crop
                </CardTitle>
                <Sprout className="h-8 w-8 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                  {selectedLocation.cropType}
                </div>
                <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>
                  Daily water need: {cropWaterRequirements[selectedLocation.cropType]} mm
                </p>
                <div className="mt-2">
                  <Badge variant="outline" className="text-xs">
                    Water-efficient crop
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Farmers Section */}
          <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-lg`}>
            <CardHeader>
              <CardTitle className={`flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                <Users className="h-5 w-5 text-green-600" />
                Send Irrigation Advice to Farmers
              </CardTitle>
              <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                Automated daily recommendations for registered farmers
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Bulk Send Actions */}
              <div className={`p-4 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-50"}`}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Button
                      onClick={handleSendAllAdvice}
                      disabled={isBulkSending || loading || irrigationData.length === 0}
                      className="bg-blue-600 hover:bg-blue-700 shadow-lg"
                    >
                      {isBulkSending ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Sending to {mockFarmers.length} farmers...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Send All Today's Advice
                        </>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-600" : ""}
                    >
                      <Bell className="h-4 w-4 mr-2" />
                      Schedule Notifications
                    </Button>
                  </div>
                  {lastAutomatedSendDate && (
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-green-500" />
                      <span className={isDark ? "text-gray-400" : "text-gray-600"}>
                        Last automated send:{" "}
                        {lastAutomatedSendDate === new Date().toISOString().split("T")[0]
                          ? "Today"
                          : lastAutomatedSendDate}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Farmers Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockFarmers.map((farmer) => {
                  const currentSendingState = sendingStatus.get(farmer.id) || { status: "idle", message: "" }
                  const today = new Date().toISOString().split("T")[0]
                  const todayRecommendation = irrigationData.find((rec) => rec.date === today)
                  const canSend = !loading && todayRecommendation && currentSendingState.status !== "sending"
                  const isSelected = selectedFarmer?.id === farmer.id

                  return (
                    <div
                      key={farmer.id}
                      className={`p-4 border rounded-xl cursor-pointer transition-all duration-200 hover:shadow-lg ${
                        isSelected
                          ? isDark
                            ? "bg-green-900 border-green-600 shadow-lg"
                            : "bg-green-50 border-green-300 shadow-lg"
                          : isDark
                            ? "bg-gray-700 border-gray-600 hover:bg-gray-600"
                            : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                      }`}
                      onClick={() => handleFarmerSelect(farmer)}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{farmer.name}</h3>
                          {isSelected && <CheckCircle className="h-4 w-4 text-green-500" />}
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <MapPin className="h-3 w-3 text-gray-400" />
                            <span className={isDark ? "text-gray-400" : "text-gray-600"}>
                              {farmer.location.region}, {farmer.location.woreda}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Sprout className="h-3 w-3 text-green-500" />
                            <span className={isDark ? "text-gray-400" : "text-gray-600"}>
                              {farmer.primaryCrop} • {farmer.farmSize} hectares
                            </span>
                          </div>
                        </div>

                        {isSelected && (
                          <div className="pt-3 border-t border-gray-200 dark:border-gray-600">
                            <Button
                              size="sm"
                              className="w-full bg-green-600 hover:bg-green-700"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleSendAdvice(farmer)
                              }}
                              disabled={!canSend}
                            >
                              {currentSendingState.status === "sending" ? (
                                <>
                                  <Loader2 className="h-3 w-3 mr-2 animate-spin" />
                                  Sending...
                                </>
                              ) : (
                                <>
                                  <MessageSquare className="h-3 w-3 mr-2" />
                                  Send Today's Advice
                                </>
                              )}
                            </Button>
                            {currentSendingState.message && (
                              <div
                                className={`mt-2 text-xs flex items-center gap-1 ${
                                  currentSendingState.status === "success"
                                    ? "text-green-600"
                                    : currentSendingState.status === "error"
                                      ? "text-red-600"
                                      : "text-gray-500"
                                }`}
                              >
                                {currentSendingState.status === "success" && <CheckCircle className="h-3 w-3" />}
                                {currentSendingState.status === "error" && <XCircle className="h-3 w-3" />}
                                {currentSendingState.message}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Enhanced Weather Forecast Table */}
          <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-lg`}>
            <CardHeader>
              <CardTitle className={`flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                <Calendar className="h-5 w-5 text-blue-600" />
                7-Day Weather Forecast for {selectedLocation.name}
              </CardTitle>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-gray-400" />
                  <span className={isDark ? "text-gray-400" : "text-gray-600"}>
                    {weatherData.latitude.toFixed(2)}, {weatherData.longitude.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="h-3 w-3 text-gray-400" />
                  <span className={isDark ? "text-gray-400" : "text-gray-600"}>
                    Elevation: {weatherData.elevation}m
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className={isDark ? "border-gray-700" : ""}>
                      <TableHead className={isDark ? "text-gray-300" : ""}>Date</TableHead>
                      <TableHead className={isDark ? "text-gray-300" : ""}>Weather</TableHead>
                      <TableHead className={isDark ? "text-gray-300" : ""}>Temperature</TableHead>
                      <TableHead className={isDark ? "text-gray-300" : ""}>Precipitation</TableHead>
                      <TableHead className={isDark ? "text-gray-300" : ""}>Soil Moisture</TableHead>
                      <TableHead className={isDark ? "text-gray-300" : ""}>Irrigation</TableHead>
                      <TableHead className={isDark ? "text-gray-300" : ""}>Recommendation</TableHead>
                      <TableHead className={isDark ? "text-gray-300" : ""}>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {weatherData.daily.map((day, index) => {
                      const irrigationInfo = irrigationData[index] || ({} as IrrigationRecommendation)
                      const isToday = day.date === new Date().toISOString().split("T")[0]

                      return (
                        <TableRow
                          key={index}
                          className={`${isDark ? "border-gray-700 hover:bg-gray-700" : "hover:bg-gray-50"} ${
                            isToday ? "bg-blue-50 dark:bg-blue-900/20" : ""
                          }`}
                        >
                          <TableCell className={`font-medium ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                            <div>
                              {new Date(day.date).toLocaleDateString("en-US", {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                              })}
                              {isToday && (
                                <Badge variant="outline" className="ml-2 text-xs">
                                  Today
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {getWeatherIcon(day)}
                              <div className="flex items-center gap-1">
                                <Wind className="h-3 w-3 text-gray-400" />
                                <span className="text-xs text-gray-500">{day.windSpeedMax.toFixed(1)} km/h</span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center gap-1">
                                <Thermometer className="h-3 w-3 text-red-500" />
                                <span className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                                  {day.temperatureMax.toFixed(1)}°C
                                </span>
                              </div>
                              <div className="text-xs text-gray-500">Min: {day.temperatureMin.toFixed(1)}°C</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center gap-1">
                                <CloudRain className="h-3 w-3 text-blue-500" />
                                <span className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                                  {day.precipitationSum.toFixed(1)} mm
                                </span>
                              </div>
                              <Progress value={Math.min(100, (day.precipitationSum / 20) * 100)} className="h-1" />
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center gap-1">
                                <Activity className="h-3 w-3 text-green-500" />
                                <span className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                                  {(irrigationInfo.soilMoisture * 100).toFixed(1)}%
                                </span>
                              </div>
                              <Progress value={irrigationInfo.soilMoisture * 100} className="h-1" />
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Droplets className="h-3 w-3 text-cyan-500" />
                              <span
                                className={`text-sm font-medium ${
                                  irrigationInfo.irrigationNeed > 0
                                    ? "text-blue-600"
                                    : isDark
                                      ? "text-gray-400"
                                      : "text-gray-500"
                                }`}
                              >
                                {irrigationInfo.irrigationNeed?.toFixed(1) || 0} mm
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                irrigationInfo.recommendation?.includes("no irrigation")
                                  ? "default"
                                  : irrigationInfo.recommendation?.includes("Heavy rain")
                                    ? "destructive"
                                    : "secondary"
                              }
                              className="text-xs"
                            >
                              {irrigationInfo.recommendation}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleViewDayDetails(day, irrigationInfo)}
                              className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}
                            >
                              <Eye className="h-3 w-3" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Enhanced Irrigation Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-lg`}>
              <CardHeader>
                <CardTitle className={`flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                  <Droplets className="h-5 w-5 text-blue-600" />
                  Water Requirements Summary
                </CardTitle>
                <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  Based on {selectedLocation.cropType} crop requirements
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className={isDark ? "text-gray-300" : "text-gray-700"}>Crop Water Need (7 days):</span>
                    <span className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>
                      {(cropWaterRequirements[selectedLocation.cropType] * 7).toFixed(1)} mm
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className={isDark ? "text-gray-300" : "text-gray-700"}>Expected Precipitation:</span>
                    <span className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>
                      {stats.totalRainfall.toFixed(1)} mm
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className={isDark ? "text-gray-300" : "text-gray-700"}>Total Evapotranspiration:</span>
                    <span className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>
                      {weatherData.daily.reduce((sum, day) => sum + day.evapotranspiration, 0).toFixed(1)} mm
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-t pt-2 mt-2 border-gray-200 dark:border-gray-700">
                    <span className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
                      Recommended Irrigation:
                    </span>
                    <span className="font-bold text-green-600 text-lg">{stats.totalIrrigation.toFixed(1)} mm</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-lg`}>
              <CardHeader>
                <CardTitle className={`flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                  <Calendar className="h-5 w-5 text-green-600" />
                  Optimal Irrigation Schedule
                </CardTitle>
                <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  Recommended irrigation days and amounts
                </p>
              </CardHeader>
              <CardContent>
                {irrigationData.filter((day) => day.irrigationNeed > 0).length > 0 ? (
                  <div className="space-y-3">
                    {irrigationData
                      .filter((day) => day.irrigationNeed > 0)
                      .map((day, index) => (
                        <div
                          key={index}
                          className={`flex items-center justify-between p-3 rounded-lg ${
                            isDark ? "bg-gray-700" : "bg-gray-50"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-blue-500" />
                            <span className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>
                              {new Date(day.date).toLocaleDateString("en-US", {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                              })}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Droplets className="h-4 w-4 text-cyan-500" />
                            <span className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>
                              {day.irrigationNeed.toFixed(1)} mm
                            </span>
                            <Badge variant="outline" className="text-xs">
                              Morning
                            </Badge>
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-3" />
                    <p className={`${isDark ? "text-gray-300" : "text-gray-700"} font-medium`}>No irrigation needed!</p>
                    <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                      Expected rainfall is sufficient for the next 7 days
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {/* Day Detail Modal */}
      <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
        <DialogContent className={`max-w-2xl ${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <DialogHeader>
            <DialogTitle className={`flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"}`}>
              <Calendar className="h-5 w-5 text-blue-600" />
              Weather Details - {selectedDay && new Date(selectedDay.date).toLocaleDateString()}
            </DialogTitle>
          </DialogHeader>
          {selectedDay && (
            <div className="space-y-6">
              {/* Weather Overview */}
              <div className={`p-4 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-50"}`}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Thermometer className="h-6 w-6 text-red-500" />
                    </div>
                    <div className={`text-lg font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                      {selectedDay.temperatureMax?.toFixed(1)}°C
                    </div>
                    <div className="text-xs text-gray-500">Max Temp</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <CloudRain className="h-6 w-6 text-blue-500" />
                    </div>
                    <div className={`text-lg font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                      {selectedDay.precipitationSum?.toFixed(1)} mm
                    </div>
                    <div className="text-xs text-gray-500">Precipitation</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Activity className="h-6 w-6 text-green-500" />
                    </div>
                    <div className={`text-lg font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                      {(selectedDay.soilMoisture * 100)?.toFixed(1)}%
                    </div>
                    <div className="text-xs text-gray-500">Soil Moisture</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Wind className="h-6 w-6 text-gray-500" />
                    </div>
                    <div className={`text-lg font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                      {selectedDay.windSpeedMax?.toFixed(1)} km/h
                    </div>
                    <div className="text-xs text-gray-500">Wind Speed</div>
                  </div>
                </div>
              </div>

              {/* Irrigation Recommendation */}
              <div className="space-y-4">
                <h3 className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
                  Irrigation Recommendation
                </h3>
                <div
                  className={`p-4 rounded-lg border ${
                    selectedDay.irrigationNeed > 0
                      ? isDark
                        ? "bg-blue-900/20 border-blue-800"
                        : "bg-blue-50 border-blue-200"
                      : isDark
                        ? "bg-green-900/20 border-green-800"
                        : "bg-green-50 border-green-200"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Droplets
                      className={`h-5 w-5 ${selectedDay.irrigationNeed > 0 ? "text-blue-500" : "text-green-500"}`}
                    />
                    <span className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>
                      {selectedDay.recommendation}
                    </span>
                  </div>
                  {selectedDay.irrigationNeed > 0 && (
                    <div className="text-sm space-y-1">
                      <p className={isDark ? "text-gray-300" : "text-gray-700"}>
                        <strong>Amount:</strong> {selectedDay.irrigationNeed?.toFixed(1)} mm
                      </p>
                      <p className={isDark ? "text-gray-300" : "text-gray-700"}>
                        <strong>Best time:</strong> Early morning (6-8 AM)
                      </p>
                      <p className={isDark ? "text-gray-300" : "text-gray-700"}>
                        <strong>Water deficit:</strong> {selectedDay.waterDeficit?.toFixed(1)} mm
                      </p>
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
                    <Download className="h-4 w-4 mr-1" />
                    Export Details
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
    </div>
  )
}

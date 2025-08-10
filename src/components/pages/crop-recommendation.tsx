"use client"

import { Tooltip, TooltipProvider } from "../ui/tooltip"

import { useMemo, useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Label } from "../ui/label"
import { Slider } from "../ui/slider"
import { Switch } from "../ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Alert, AlertDescription, AlertTitle } from "../ui/alert"
import { Brain, Loader2, CheckCircle, AlertTriangle, Sun, Moon, Droplets, Thermometer, CloudRain } from "lucide-react"
import { cropParameters } from "../../lib/mock-data"
import { ChartContainer, ChartTooltipContent } from "../ui/chart"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from "recharts"
import type { CropType, GrowthStage, SoilType, CropWaterRecommendation } from "../../types/irrigation"

export default function CropRecommendationsPage() {
  const [cropType, setCropType] = useState<CropType>("Teff")
  const [growthStage, setGrowthStage] = useState<GrowthStage>("vegetative")
  const [soilType, setSoilType] = useState<SoilType>("loam")
  const [currentSoilMoisture, setCurrentSoilMoisture] = useState(50) // %
  const [expectedPrecipitation, setExpectedPrecipitation] = useState(5) // mm
  const [temperature, setTemperature] = useState(25) // °C
  const [recommendation, setRecommendation] = useState<CropWaterRecommendation | null>(null)
  const [isPredicting, setIsPredicting] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  const generateRecommendation = async () => {
    setIsPredicting(true)
    setRecommendation(null)
    // Simulate AI model processing time
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const params = cropParameters[cropType]
    if (!params) {
      setRecommendation({
        recommendation: "Error: Crop parameters not found.",
        waterAmount: 0,
        reasoning: "Please select a valid crop type.",
        confidence: 0,
      })
      setIsPredicting(false)
      return
    }

    const baseWaterNeed = params.baseWaterNeed
    const growthMultiplier = params.growthStageMultiplier[growthStage]
    const soilAdjustment = params.soilTypeAdjustment[soilType]
    const criticalMoisture = params.criticalMoistureThreshold

    // Calculate adjusted water need
    let calculatedWaterNeed = baseWaterNeed * growthMultiplier * soilAdjustment

    // Adjust based on current soil moisture and expected precipitation
    let reasoning = ""
    let finalRecommendation = ""
    let confidence = 90 // Base confidence

    if (currentSoilMoisture < criticalMoisture) {
      calculatedWaterNeed += (criticalMoisture - currentSoilMoisture) * 0.5 // Add more for low moisture
      reasoning += `Current soil moisture (${currentSoilMoisture}%) is below critical threshold (${criticalMoisture}%). `
      confidence -= 5 // Slightly lower confidence due to critical state
    } else if (currentSoilMoisture > 70) {
      calculatedWaterNeed *= 0.5 // Reduce if very wet
      reasoning += `Soil is currently very moist (${currentSoilMoisture}%). `
      confidence -= 5
    }

    if (expectedPrecipitation > 10) {
      calculatedWaterNeed = Math.max(0, calculatedWaterNeed - expectedPrecipitation * 0.8) // Reduce significantly for heavy rain
      reasoning += `Heavy rainfall (${expectedPrecipitation}mm) is expected. `
      confidence += 5 // More confident with clear weather
    } else if (expectedPrecipitation > 0) {
      calculatedWaterNeed = Math.max(0, calculatedWaterNeed - expectedPrecipitation * 0.5) // Reduce for light rain
      reasoning += `Light rainfall (${expectedPrecipitation}mm) is expected. `
    } else {
      reasoning += `No rainfall expected. `
    }

    // Temperature impact (simplified)
    if (temperature > 30) {
      calculatedWaterNeed *= 1.1 // Increase for high temp (more evapotranspiration)
      reasoning += `High temperature (${temperature}°C) increases water demand. `
    } else if (temperature < 15) {
      calculatedWaterNeed *= 0.9 // Decrease for low temp
      reasoning += `Lower temperature (${temperature}°C) reduces water demand. `
    }

    calculatedWaterNeed = Math.max(0, calculatedWaterNeed) // Ensure non-negative

    if (calculatedWaterNeed > 15) {
      finalRecommendation = `Heavy Irrigation: ${calculatedWaterNeed.toFixed(1)} mm`
      reasoning += "Significant water deficit identified."
    } else if (calculatedWaterNeed > 5) {
      finalRecommendation = `Moderate Irrigation: ${calculatedWaterNeed.toFixed(1)} mm`
      reasoning += "Moderate water deficit identified."
    } else if (calculatedWaterNeed > 0.5) {
      finalRecommendation = `Light Irrigation: ${calculatedWaterNeed.toFixed(1)} mm`
      reasoning += "Slight water deficit identified."
    } else {
      finalRecommendation = "No Irrigation Needed"
      calculatedWaterNeed = 0
      reasoning += "Current conditions are optimal or sufficient moisture is present."
    }

    setRecommendation({
      recommendation: finalRecommendation,
      waterAmount: calculatedWaterNeed,
      reasoning: reasoning.trim(),
      confidence: Math.min(100, Math.max(50, confidence)), // Keep confidence within reasonable bounds
    })
    setIsPredicting(false)
  }

  // Memoized chart data generation
  const chartData = useMemo(() => {
    const params = cropParameters[cropType]
    if (!params) return []

    const stages: GrowthStage[] = ["seedling", "vegetative", "flowering", "maturity"]
    return stages.map((stage) => {
      const baseWaterNeed = params.baseWaterNeed
      const growthMultiplier = params.growthStageMultiplier[stage]
      const soilAdjustment = params.soilTypeAdjustment[soilType]
      let demand = baseWaterNeed * growthMultiplier * soilAdjustment

      // Apply simplified environmental factors for visualization
      if (temperature > 30) demand *= 1.1
      if (temperature < 15) demand *= 0.9

      demand = Math.max(0, demand - expectedPrecipitation * 0.5) // Reduce by half of expected rain

      return {
        name: stage.charAt(0).toUpperCase() + stage.slice(1), // Capitalize first letter
        "Water Demand (mm)": Number.parseFloat(demand.toFixed(1)),
      }
    })
  }, [cropType, soilType, temperature, expectedPrecipitation])

  // Environmental factors data for visualization
  const environmentalData = [
    { name: "Soil Moisture", value: currentSoilMoisture, color: "#10b981", unit: "%" },
    { name: "Temperature", value: temperature, color: "#f59e0b", unit: "°C" },
    { name: "Precipitation", value: expectedPrecipitation, color: "#3b82f6", unit: "mm" },
  ]

  // Crop comparison data
  const cropComparisonData = useMemo(() => {
    return Object.keys(cropParameters).map((crop) => {
      const params = cropParameters[crop as CropType]
      const baseWaterNeed = params.baseWaterNeed
      const growthMultiplier = params.growthStageMultiplier[growthStage]
      const soilAdjustment = params.soilTypeAdjustment[soilType]
      let demand = baseWaterNeed * growthMultiplier * soilAdjustment

      if (temperature > 30) demand *= 1.1
      if (temperature < 15) demand *= 0.9
      demand = Math.max(0, demand - expectedPrecipitation * 0.5)

      return {
        name: crop,
        demand: Number.parseFloat(demand.toFixed(1)),
        isSelected: crop === cropType,
      }
    })
  }, [cropType, growthStage, soilType, temperature, expectedPrecipitation])

  return (
    <div className={`space-y-6 transition-colors duration-300 ${isDark ? "dark" : ""}`}>
      <div className="flex items-center justify-between">
        <h1 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
          Crop-Specific Water Recommendations
        </h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center space-x-2">
            <Sun className="h-4 w-4" />
            <Switch checked={isDark} onCheckedChange={setIsDark} className="data-[state=checked]:bg-green-600" />
            <Moon className="h-4 w-4" />
          </div>
          <Button onClick={generateRecommendation} disabled={isPredicting} className="bg-green-600 hover:bg-green-700">
            <Brain className="h-4 w-4 mr-2" />
            {isPredicting ? "Analyzing..." : "Generate Recommendation"}
          </Button>
        </div>
      </div>

      {/* Environmental Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {environmentalData.map((item, index) => (
          <Card key={index} className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {item.name === "Soil Moisture" && <Droplets className="h-4 w-4 text-blue-500" />}
                  {item.name === "Temperature" && <Thermometer className="h-4 w-4 text-orange-500" />}
                  {item.name === "Precipitation" && <CloudRain className="h-4 w-4 text-blue-600" />}
                  <span className={`text-sm font-medium ${isDark ? "text-gray-200" : "text-gray-700"}`}>
                    {item.name}
                  </span>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                    {item.value}
                    {item.unit}
                  </div>
                </div>
              </div>
              <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                <div
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: item.color,
                    width: `${Math.min(100, (item.value / (item.name === "Temperature" ? 40 : item.name === "Precipitation" ? 50 : 100)) * 100)}%`,
                  }}
                ></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Input Parameters Card */}
      <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
        <CardHeader>
          <CardTitle className={isDark ? "text-white" : "text-gray-900"}>Simulate Crop Scenario</CardTitle>
          <p className={`text-sm ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>
            Adjust parameters to see AI-driven water recommendations.
          </p>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <Label htmlFor="crop-type" className={isDark ? "text-gray-200" : ""}>
              Crop Type
            </Label>
            <Select value={cropType} onValueChange={(value: CropType) => setCropType(value)}>
              <SelectTrigger
                id="crop-type"
                className={`mt-1 ${isDark ? "bg-gray-700 border-gray-600 text-white" : ""}`}
              >
                <SelectValue placeholder="Select Crop" />
              </SelectTrigger>
              <SelectContent className={isDark ? "bg-gray-700 border-gray-600" : ""}>
                {Object.keys(cropParameters).map((crop) => (
                  <SelectItem key={crop} value={crop} className={isDark ? "text-white hover:bg-gray-600" : ""}>
                    {crop}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="growth-stage" className={isDark ? "text-gray-200" : ""}>
              Growth Stage
            </Label>
            <Select value={growthStage} onValueChange={(value: GrowthStage) => setGrowthStage(value)}>
              <SelectTrigger
                id="growth-stage"
                className={`mt-1 ${isDark ? "bg-gray-700 border-gray-600 text-white" : ""}`}
              >
                <SelectValue placeholder="Select Stage" />
              </SelectTrigger>
              <SelectContent className={isDark ? "bg-gray-700 border-gray-600" : ""}>
                <SelectItem value="seedling" className={isDark ? "text-white hover:bg-gray-600" : ""}>
                  Seedling
                </SelectItem>
                <SelectItem value="vegetative" className={isDark ? "text-white hover:bg-gray-600" : ""}>
                  Vegetative
                </SelectItem>
                <SelectItem value="flowering" className={isDark ? "text-white hover:bg-gray-600" : ""}>
                  Flowering
                </SelectItem>
                <SelectItem value="maturity" className={isDark ? "text-white hover:bg-gray-600" : ""}>
                  Maturity
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="soil-type" className={isDark ? "text-gray-200" : ""}>
              Soil Type
            </Label>
            <Select value={soilType} onValueChange={(value: SoilType) => setSoilType(value)}>
              <SelectTrigger
                id="soil-type"
                className={`mt-1 ${isDark ? "bg-gray-700 border-gray-600 text-white" : ""}`}
              >
                <SelectValue placeholder="Select Soil Type" />
              </SelectTrigger>
              <SelectContent className={isDark ? "bg-gray-700 border-gray-600" : ""}>
                <SelectItem value="clay" className={isDark ? "text-white hover:bg-gray-600" : ""}>
                  Clay
                </SelectItem>
                <SelectItem value="sandy loam" className={isDark ? "text-white hover:bg-gray-600" : ""}>
                  Sandy Loam
                </SelectItem>
                <SelectItem value="loam" className={isDark ? "text-white hover:bg-gray-600" : ""}>
                  Loam
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="col-span-full md:col-span-1">
            <Label htmlFor="soil-moisture" className={isDark ? "text-gray-200" : ""}>
              Current Soil Moisture ({currentSoilMoisture}%)
            </Label>
            <Slider
              id="soil-moisture"
              min={0}
              max={100}
              step={1}
              value={[currentSoilMoisture]}
              onValueChange={(val) => setCurrentSoilMoisture(val[0])}
              className="mt-3"
            />
          </div>

          <div className="col-span-full md:col-span-1">
            <Label htmlFor="precipitation" className={isDark ? "text-gray-200" : ""}>
              Expected Precipitation ({expectedPrecipitation} mm)
            </Label>
            <Slider
              id="precipitation"
              min={0}
              max={50}
              step={1}
              value={[expectedPrecipitation]}
              onValueChange={(val) => setExpectedPrecipitation(val[0])}
              className="mt-3"
            />
          </div>

          <div className="col-span-full md:col-span-1">
            <Label htmlFor="temperature" className={isDark ? "text-gray-200" : ""}>
              Temperature ({temperature}°C)
            </Label>
            <Slider
              id="temperature"
              min={10}
              max={40}
              step={1}
              value={[temperature]}
              onValueChange={(val) => setTemperature(val[0])}
              className="mt-3"
            />
          </div>
        </CardContent>
      </Card>

      {/* Recommendation Output */}
      {isPredicting && (
        <Alert className={`mt-4 ${isDark ? "bg-gray-800 border-gray-700" : ""}`}>
          <Loader2 className="h-4 w-4 animate-spin" />
          <AlertTitle className={isDark ? "text-white" : ""}>Generating Recommendation...</AlertTitle>
          <AlertDescription className={isDark ? "text-gray-300" : ""}>
            Please wait while the AI model analyzes the scenario.
          </AlertDescription>
        </Alert>
      )}

      {recommendation && !isPredicting && (
        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader>
            <CardTitle className={`flex items-center gap-2 ${isDark ? "text-white" : ""}`}>
              <Brain className="h-5 w-5 text-blue-600" /> AI Recommendation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert
              variant={
                recommendation.waterAmount > 10 ? "destructive" : recommendation.waterAmount > 0 ? "default" : "default"
              }
              className={isDark ? "bg-gray-700 border-gray-600" : ""}
            >
              {recommendation.waterAmount > 0 ? (
                <AlertTriangle className="h-4 w-4" />
              ) : (
                <CheckCircle className="h-4 w-4" />
              )}
              <AlertTitle className={`text-lg font-bold ${isDark ? "text-white" : ""}`}>
                {recommendation.recommendation}
              </AlertTitle>
              <AlertDescription className={isDark ? "text-gray-300" : ""}>
                <p className="text-base">{recommendation.reasoning}</p>
                <div
                  className={`mt-2 flex items-center space-x-4 text-sm ${isDark ? "text-gray-400" : "text-muted-foreground"}`}
                >
                  <span>Confidence: {recommendation.confidence}%</span>
                  {recommendation.waterAmount > 0 && (
                    <span>Recommended Water: {recommendation.waterAmount.toFixed(1)} mm</span>
                  )}
                </div>
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      )}

      {/* Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Water Demand Curve */}
        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader>
            <CardTitle className={isDark ? "text-white" : "text-gray-900"}>
              Water Demand Curve by Growth Stage
            </CardTitle>
            <p className={`text-sm ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>
              Illustrates how water demand changes across different growth stages for the selected crop.
            </p>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                "Water Demand (mm)": {
                  label: "Water Demand (mm)",
                  color: "#10b981",
                },
              }}
              className="h-[250px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#374151" : "#e5e7eb"} />
                  <XAxis dataKey="name" stroke={isDark ? "#9ca3af" : "#6b7280"} />
                  <YAxis stroke={isDark ? "#9ca3af" : "#6b7280"} />
                  <TooltipProvider>
                    <Tooltip
                      content={<ChartTooltipContent />}
                      contentStyle={{
                        backgroundColor: isDark ? "#1f2937" : "#ffffff",
                        border: `1px solid ${isDark ? "#374151" : "#e5e7eb"}`,
                        borderRadius: "8px",
                        color: isDark ? "#ffffff" : "#000000",
                      }}
                    />
                  </TooltipProvider>
                  <Line
                    type="monotone"
                    dataKey="Water Demand (mm)"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={{
                      fill: "#10b981",
                    }}
                    activeDot={{
                      r: 6,
                      fill: "#10b981",
                      stroke: "white",
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Crop Comparison */}
        <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <CardHeader>
            <CardTitle className={isDark ? "text-white" : "text-gray-900"}>Crop Water Demand Comparison</CardTitle>
            <p className={`text-sm ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>
              Compare water requirements across different crops under current conditions.
            </p>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cropComparisonData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#374151" : "#e5e7eb"} />
                  <XAxis dataKey="name" stroke={isDark ? "#9ca3af" : "#6b7280"} />
                  <YAxis stroke={isDark ? "#9ca3af" : "#6b7280"} />
                  <TooltipProvider>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: isDark ? "#1f2937" : "#ffffff",
                        border: `1px solid ${isDark ? "#374151" : "#e5e7eb"}`,
                        borderRadius: "8px",
                        color: isDark ? "#ffffff" : "#000000",
                      }}
                    />
                  </TooltipProvider>
                  <Bar
                    dataKey="demand"
                    fill={(entry) => (entry.isSelected ? "#10b981" : "#6b7280")}
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Label } from "../ui/label"
import { Input } from "../ui/input"
import { Alert, AlertDescription, AlertTitle } from "../ui/alert"
import { FlaskConical, Brain, Loader2, CheckCircle, AlertTriangle, MapPin } from "lucide-react"
import {  generateSoilNutrientDataForFarmer, mockFarmers, soilHealthThresholds } from "../../lib/mock-data"
import type { SoilNutrientData, SoilHealthRecommendation } from "../../types/irrigation"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
export default function SoilHealthAnalyzerPage() {
  const [selectedFarmerId, setSelectedFarmerId] = useState<string>(mockFarmers[0]?.id || "")
  const [currentSoilData, setCurrentSoilData] = useState<SoilNutrientData>(
    generateSoilNutrientDataForFarmer(mockFarmers[0]?.id || ""),
  )
  const [recommendations, setRecommendations] = useState<SoilHealthRecommendation[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [, setImageAnalysisResult] = useState<string | null>(null)

  useEffect(() => {
    if (selectedFarmerId) {
      setCurrentSoilData(generateSoilNutrientDataForFarmer(selectedFarmerId))
      setRecommendations([]) // Clear recommendations when farmer changes
      setImageAnalysisResult(null) // Clear image analysis result
    }
  }, [selectedFarmerId])

  const analyzeSoilHealth = async () => {
    setIsAnalyzing(true)
    setRecommendations([])
    setImageAnalysisResult(null)

    // Simulate AI model processing time
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const newRecommendations: SoilHealthRecommendation[] = []

    // pH analysis
    if (currentSoilData.pH < soilHealthThresholds.pH.optimalMin) {
      newRecommendations.push({
        nutrient: "pH",
        status: "low",
        advice: `Soil pH (${currentSoilData.pH}) is low. Consider adding lime to raise pH for optimal nutrient availability.`,
        severity: "high",
      })
    } else if (currentSoilData.pH > soilHealthThresholds.pH.optimalMax) {
      newRecommendations.push({
        nutrient: "pH",
        status: "high",
        advice: `Soil pH (${currentSoilData.pH}) is high. Consider adding sulfur or organic matter to lower pH.`,
        severity: "medium",
      })
    }

    // Nitrogen analysis
    if (currentSoilData.nitrogen < soilHealthThresholds.nitrogen.optimalMin) {
      newRecommendations.push({
        nutrient: "nitrogen",
        status: "low",
        advice: `Nitrogen (${currentSoilData.nitrogen} ppm) is low. Apply urea or compost before next irrigation.`,
        severity: "high",
      })
    } else if (currentSoilData.nitrogen > soilHealthThresholds.nitrogen.optimalMax) {
      newRecommendations.push({
        nutrient: "nitrogen",
        status: "high",
        advice: `Nitrogen (${currentSoilData.nitrogen} ppm) is high. Avoid nitrogen fertilizers to prevent runoff and excessive vegetative growth.`,
        severity: "low",
      })
    }

    // Phosphorus analysis
    if (currentSoilData.phosphorus < soilHealthThresholds.phosphorus.optimalMin) {
      newRecommendations.push({
        nutrient: "phosphorus",
        status: "low",
        advice: `Phosphorus (${currentSoilData.phosphorus} ppm) is low. Incorporate rock phosphate or bone meal.`,
        severity: "medium",
      })
    }

    // Potassium analysis
    if (currentSoilData.potassium < soilHealthThresholds.potassium.optimalMin) {
      newRecommendations.push({
        nutrient: "potassium",
        status: "low",
        advice: `Potassium (${currentSoilData.potassium} ppm) is low. Use potash fertilizers or wood ash.`,
        severity: "medium",
      })
    }

    // Organic Matter analysis
    if (currentSoilData.organicMatter < soilHealthThresholds.organicMatter.optimalMin) {
      newRecommendations.push({
        nutrient: "organicMatter",
        status: "low",
        advice: `Organic matter (${currentSoilData.organicMatter}%) is low. Increase compost, cover cropping, or manure application.`,
        severity: "high",
      })
    }

    if (newRecommendations.length === 0) {
      newRecommendations.push({
        nutrient: "overall",
        status: "optimal",
        advice: "Soil health is excellent! Continue good management practices.",
        severity: "low",
      })
    }

    setRecommendations(newRecommendations)
    setIsAnalyzing(false)
  }

  const handleImageUploadMock = async () => {
    setIsAnalyzing(true)
    setRecommendations([])
    setImageAnalysisResult(null)

    await new Promise((resolve) => setTimeout(resolve, 2000)) // Simulate image processing

    const mockImageResults = [
      "Image analysis suggests moderate soil compaction. Consider light tillage.",
      "Image shows good soil aggregate structure, indicating healthy soil.",
      "Signs of nutrient deficiency (yellowing leaves) detected. Cross-reference with sensor data.",
      "Potential for waterlogging in some areas. Improve drainage.",
    ]
    const randomResult = mockImageResults[Math.floor(Math.random() * mockImageResults.length)]
    setImageAnalysisResult(randomResult)
    setIsAnalyzing(false)
  }

  const getSeverityVariant = (severity: "low" | "medium" | "high") => {
    switch (severity) {
      case "high":
        return "destructive"
      case "medium":
        return "default" // Using default for medium, could be secondary or custom
      case "low":
        return "default"
      default:
        return "default"
    }
  }

  const selectedFarmer = mockFarmers.find((f) => f.id === selectedFarmerId)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Soil Health AI Analyzer</h1>
        <Button onClick={analyzeSoilHealth} disabled={isAnalyzing} className="bg-green-600 hover:bg-green-700">
          <Brain className="h-4 w-4 mr-2" />
          {isAnalyzing ? "Analyzing..." : "Analyze Soil Data"}
        </Button>
      </div>

      {/* Location Selection and Forecasted Data Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-blue-600" /> Select Location & Forecasted Soil Data
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Choose a farmer's location to view its forecasted soil health data.
          </p>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="farmer-select">Select Farmer Location</Label>
            <Select value={selectedFarmerId} onValueChange={setSelectedFarmerId}>
              <SelectTrigger id="farmer-select" className="mt-1">
                <SelectValue placeholder="Select a farmer" />
              </SelectTrigger>
              <SelectContent>
                {mockFarmers.map((farmer) => (
                  <SelectItem key={farmer.id} value={farmer.id}>
                    {farmer.name} ({farmer.location.region}, {farmer.location.woreda})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {selectedFarmer && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Latitude</Label>
                <Input value={selectedFarmer.location.latitude.toFixed(4)} readOnly className="mt-1" />
              </div>
              <div>
                <Label>Longitude</Label>
                <Input value={selectedFarmer.location.longitude.toFixed(4)} readOnly className="mt-1" />
              </div>
              <div>
                <Label>Region</Label>
                <Input value={selectedFarmer.location.region} readOnly className="mt-1" />
              </div>
              <div>
                <Label>Woreda</Label>
                <Input value={selectedFarmer.location.woreda} readOnly className="mt-1" />
              </div>
            </div>
          )}
          <div className="col-span-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-4 p-4 border rounded-md bg-gray-50">
            <h3 className="col-span-full text-lg font-semibold mb-2">Forecasted Soil Nutrients:</h3>
            <div>
              <Label>pH Level</Label>
              <Input value={currentSoilData.pH.toFixed(1)} readOnly className="mt-1 font-medium" />
            </div>
            <div>
              <Label>Nitrogen (N) ppm</Label>
              <Input value={currentSoilData.nitrogen} readOnly className="mt-1 font-medium" />
            </div>
            <div>
              <Label>Phosphorus (P) ppm</Label>
              <Input value={currentSoilData.phosphorus} readOnly className="mt-1 font-medium" />
            </div>
            <div>
              <Label>Potassium (K) ppm</Label>
              <Input value={currentSoilData.potassium} readOnly className="mt-1 font-medium" />
            </div>
            <div>
              <Label>Organic Matter (%)</Label>
              <Input value={currentSoilData.organicMatter.toFixed(1)} readOnly className="mt-1 font-medium" />
            </div>
          </div>
        </CardContent>
      </Card>

     

      {/* Recommendations Output */}
      {isAnalyzing && (
        <Alert className="mt-4">
          <Loader2 className="h-4 w-4 animate-spin" />
          <AlertTitle>Analyzing Soil Data...</AlertTitle>
          <AlertDescription>Please wait while the AI model processes the inputs.</AlertDescription>
        </Alert>
      )}

      {recommendations.length > 0 && !isAnalyzing && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FlaskConical className="h-5 w-5 text-green-600" /> Soil Health Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recommendations.map((rec, index) => (
              <Alert key={index} variant={getSeverityVariant(rec.severity)}>
                {rec.severity === "high" ? <AlertTriangle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                <AlertTitle className="capitalize">
                  {rec.nutrient.replace(/([A-Z])/g, " $1").trim()} Status: {rec.status}
                </AlertTitle>
                <AlertDescription>{rec.advice}</AlertDescription>
              </Alert>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

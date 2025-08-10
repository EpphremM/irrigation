import type { LucideIcon } from "lucide-react"

export interface Location {
  latitude: number
  longitude: number
  region: string
  woreda: string
}

export interface SoilMoistureData {
  id: string
  location: Location
  moistureLevel: number // Percentage 0-100
  timestamp: Date
  source: "satellite" | "sensor"
}

export interface IrrigationRecommendation {
  id?: string
  farmerId?: string
  location: string
  cropType: string
  recommendationType: "irrigate" | "no_irrigation" | "monitor"
  waterAmount?: number // in L/m² or mm
  confidence: number // Percentage 0-100
  reasoning: string
  timestamp: Date
  status: "sent" | "acknowledged" | "pending" | "failed"
  date: string // YYYY-MM-DD format for daily recommendations
  waterDeficit: number
  soilMoisture: number // 0.0 to 1.0
  irrigationNeed: number // in mm
  recommendation: string
}

export interface Farmer {
  id: string
  name: string
  phoneNumber: string
  location: Location
  crops: string[]
  farmSize: number // in hectares
  preferredLanguage: "amharic" | "oromo" | "tigrinya" | "english"
  registrationDate: Date
  primaryCrop?: string // Added for weather forecast page logic
}

export interface AIModelMetrics {
  accuracy: number
  precision: number
  recall: number
  f1Score: number
  lastTrainingDate: Date
  totalPredictions: number
  correctPredictions: number
}

export interface NavigationItem {
  id: string
  label: string
  icon: LucideIcon
}

export interface WeatherForecast {
  date: Date
  day: string
  tempMin: number
  tempMax: number
  condition: string
  icon: string // e.g., "sunny", "cloudy", "rainy"
  precipitation: number // in mm
  humidity: number // in %
  windSpeed: number // in km/h
}

// New types for Hyperlocal Weather Prediction
export interface HyperlocalWeatherPrediction {
  date: string
  day: string
  condition: string
  tempMax: number
  tempMin: number
  precipitation: number
  humidity: number
  windSpeed: number
  evapotranspiration: number
  precipitationProbability: number 
  modelConfidence: number 
}

// New types for Crop-Specific Water Recommendations
export type CropType = "Teff" | "Maize" | "Coffee" | "Wheat" | "Barley" | "Cotton" | "Mixed"
export type GrowthStage = "seedling" | "vegetative" | "flowering" | "maturity"
export type SoilType = "clay" | "sandy loam" | "loam"

export interface CropParameters {
  id: CropType
  name: string
  baseWaterNeed: number // in mm/day or L/m²
  growthStageMultiplier: Record<GrowthStage, number>
  soilTypeAdjustment: Record<SoilType, number>
  criticalMoistureThreshold: number // %
}

export interface CropWaterRecommendation {
  recommendation: string
  waterAmount: number // in mm or L/m²
  reasoning: string
  confidence: number // Percentage 0-100
}

// New types for Soil Health AI Analyzer
export interface SoilNutrientData {
  farmerId: string
  location: Location
  pH: number
  nitrogen: number // ppm
  phosphorus: number // ppm
  potassium: number // ppm
  organicMatter: number // %
  timestamp: Date
}

export interface SoilHealthThresholds {
  pH: { optimalMin: number; optimalMax: number }
  nitrogen: { optimalMin: number }
  phosphorus: { optimalMin: number }
  potassium: { optimalMin: number }
  organicMatter: { optimalMin: number }
}

export interface SoilHealthRecommendation {
  nutrient: string
  status: "low" | "optimal" | "high"
  advice: string
  severity: "low" | "medium" | "high"
}

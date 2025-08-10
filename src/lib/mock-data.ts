import type {
  SoilMoistureData,
  IrrigationRecommendation,
  Farmer,
  AIModelMetrics,
  HyperlocalWeatherPrediction,
  CropParameters,
  SoilHealthThresholds,
  SoilNutrientData,
} from "../types/irrigation"
export const mockSoilData: SoilMoistureData[] = [
  {
    id: "1",
    location: { latitude: 9.0054, longitude: 38.7636, region: "Oromia", woreda: "Adama" },
    moistureLevel: 25,
    timestamp: new Date(new Date().setHours(new Date().getHours() - 2)), // 2 hours ago
    source: "satellite",
  },
  {
    id: "2",
    location: { latitude: 11.5942, longitude: 37.3914, region: "Amhara", woreda: "Bahir Dar" },
    moistureLevel: 45,
    timestamp: new Date(new Date().setHours(new Date().getHours() - 4)), // 4 hours ago
    source: "sensor",
  },
  {
    id: "3",
    location: { latitude: 7.0621, longitude: 38.2085, region: "SNNP", woreda: "Hawassa" },
    moistureLevel: 15,
    timestamp: new Date(new Date().setHours(new Date().getHours() - 6)), // 6 hours ago
    source: "satellite",
  },
  {
    id: "4",
    location: { latitude: 13.49, longitude: 39.47, region: "Tigray", woreda: "Mekelle" },
    moistureLevel: 60,
    timestamp: new Date(new Date().setHours(new Date().getHours() - 1)), // 1 hour ago
    source: "sensor",
  },
  {
    id: "5",
    location: { latitude: 12.1056, longitude: 40.6347, region: "Afar", woreda: "Semera" },
    moistureLevel: 10,
    timestamp: new Date(new Date().setHours(new Date().getHours() - 3)), // 3 hours ago
    source: "satellite",
  },
]

export const mockRecommendations: IrrigationRecommendation[] = [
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
    timestamp: new Date(new Date().setDate(new Date().getDate() - 1)), // Yesterday
    status: "sent",
    date: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString().split("T")[0],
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
    timestamp: new Date(), // Today
    status: "acknowledged",
    date: new Date().toISOString().split("T")[0],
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
    timestamp: new Date(), // Today
    status: "pending",
    date: new Date().toISOString().split("T")[0],
    waterDeficit: 2,
    soilMoisture: 0.35,
    irrigationNeed: 0,
    recommendation: "Monitor closely",
  },
  {
    id: "4",
    farmerId: "farmer-4",
    location: "Oromia, Jimma",
    cropType: "Coffee",
    recommendationType: "irrigate",
    waterAmount: 20,
    confidence: 85,
    reasoning: "Severe drought conditions. Coffee plants showing signs of stress. Immediate heavy irrigation needed.",
    timestamp: new Date(new Date().setDate(new Date().getDate() - 2)), // Two days ago
    status: "failed",
    date: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString().split("T")[0],
    waterDeficit: 15,
    soilMoisture: 0.1,
    irrigationNeed: 20,
    recommendation: "Irrigate 20.0 mm",
  },
  {
    id: "5",
    farmerId: "farmer-5",
    location: "Amhara, Gondar",
    cropType: "Wheat",
    recommendationType: "no_irrigation",
    confidence: 95,
    reasoning: "Optimal soil moisture after recent rains. Wheat in tillering stage, no additional water required.",
    timestamp: new Date(), // Today
    status: "sent",
    date: new Date().toISOString().split("T")[0],
    waterDeficit: -8,
    soilMoisture: 0.6,
    irrigationNeed: 0,
    recommendation: "No irrigation needed",
  },
]

export const mockFarmers: Farmer[] = [
  {
    id: "farmer-1",
    name: "Alemayehu Tadesse",
    phoneNumber: "+251911234567",
    location: { latitude: 9.0054, longitude: 38.7636, region: "Oromia", woreda: "Adama" },
    crops: ["Teff", "Maize"],
    farmSize: 2.5,
    preferredLanguage: "amharic",
    registrationDate: new Date("2024-01-15"),
    primaryCrop: "Teff",
  },
  {
    id: "farmer-2",
    name: "Tigist Bekele",
    phoneNumber: "+251922345678",
    location: { latitude: 11.5942, longitude: 37.3914, region: "Amhara", woreda: "Bahir Dar" },
    crops: ["Wheat", "Barley"],
    farmSize: 1.8,
    preferredLanguage: "amharic",
    registrationDate: new Date("2024-01-10"),
    primaryCrop: "Wheat",
  },
  {
    id: "farmer-3",
    name: "Dawit Haile",
    phoneNumber: "+251933456789",
    location: { latitude: 7.0621, longitude: 38.2085, region: "SNNP", woreda: "Hawassa" },
    crops: ["Coffee"],
    farmSize: 3.2,
    preferredLanguage: "english",
    registrationDate: new Date("2024-01-05"),
    primaryCrop: "Coffee",
  },
  {
    id: "farmer-4",
    name: "Kebede Lemma",
    phoneNumber: "+251944567890",
    location: { latitude: 7.67, longitude: 36.83, region: "Oromia", woreda: "Jimma" },
    crops: ["Coffee", "Chat"],
    farmSize: 4.0,
    preferredLanguage: "oromo",
    registrationDate: new Date("2023-12-01"),
    primaryCrop: "Coffee",
  },
  {
    id: "farmer-5",
    name: "Fikirte Abebe",
    phoneNumber: "+251955678901",
    location: { latitude: 12.6, longitude: 37.46, region: "Amhara", woreda: "Gondar" },
    crops: ["Teff", "Wheat"],
    farmSize: 2.1,
    preferredLanguage: "amharic",
    registrationDate: new Date("2024-02-20"),
    primaryCrop: "Wheat",
  },
]

export const mockAIMetrics: AIModelMetrics = {
  accuracy: 94.2,
  precision: 92.8,
  recall: 95.1,
  f1Score: 93.9,
  lastTrainingDate: new Date("2025-10-8"),
  totalPredictions: 15420,
  correctPredictions: 14526,
}

// Mock Data for WeatherForecastPage
const today = new Date()
export const mockWeatherForecast: {
  date: Date
  day: string
  condition: string
  tempMax: number
  tempMin: number
  precipitation: number
  humidity: number
  windSpeed: number
  evapotranspiration: number
}[] = Array.from({ length: 7 }).map((_, i) => {
  const date = new Date(today)
  date.setDate(today.getDate() + i)
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  const conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain", "Heavy Rain", "Thunderstorms"]
  const randomCondition = conditions[Math.floor(Math.random() * conditions.length)]

  return {
    date: date,
    day: i === 0 ? "Today" : dayNames[date.getDay()],
    condition: randomCondition,
    tempMax: 25 + Math.floor(Math.random() * 5),
    tempMin: 15 + Math.floor(Math.random() * 3),
    precipitation: randomCondition.includes("Rain") ? Math.floor(Math.random() * 15) : 0,
    humidity: 60 + Math.floor(Math.random() * 20),
    windSpeed: 5 + Math.floor(Math.random() * 10),
    evapotranspiration: 3 + Math.random() * 2, // Mock ET
  }
})

// Mock Data for Hyperlocal Weather Prediction
export const mockStandardForecast: HyperlocalWeatherPrediction[] = Array.from({ length: 7 }).map((_, i) => {
  const date = new Date(today)
  date.setDate(today.getDate() + i)
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  const conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain", "Heavy Rain"]
  const randomCondition = conditions[Math.floor(Math.random() * conditions.length)]

  return {
    date: date.toISOString().split("T")[0],
    day: i === 0 ? "Today" : dayNames[date.getDay()],
    condition: randomCondition,
    tempMax: 26 + Math.floor(Math.random() * 4),
    tempMin: 16 + Math.floor(Math.random() * 2),
    precipitation: randomCondition.includes("Rain") ? Math.floor(Math.random() * 12) : 0,
    humidity: 65 + Math.floor(Math.random() * 15),
    windSpeed: 6 + Math.floor(Math.random() * 8),
    evapotranspiration: 3.2 + Math.random() * 1.8,
    precipitationProbability: randomCondition.includes("Rain")
      ? 50 + Math.floor(Math.random() * 40)
      : 10 + Math.floor(Math.random() * 10),
    modelConfidence: 80 + Math.floor(Math.random() * 10), // Not used for standard, but kept for type consistency
  }
})

export const mockHyperlocalForecast: HyperlocalWeatherPrediction[] = Array.from({ length: 7 }).map((_, i) => {
  const date = new Date(today)
  date.setDate(today.getDate() + i)
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  const conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain", "Heavy Rain", "Thunderstorms"]
  const randomCondition = conditions[Math.floor(Math.random() * conditions.length)]

  return {
    date: date.toISOString().split("T")[0],
    day: i === 0 ? "Today" : dayNames[date.getDay()],
    condition: randomCondition,
    tempMax: 25 + Math.floor(Math.random() * 5),
    tempMin: 15 + Math.floor(Math.random() * 3),
    precipitation: randomCondition.includes("Rain") ? Math.floor(Math.random() * 15) : 0,
    humidity: 60 + Math.floor(Math.random() * 20),
    windSpeed: 5 + Math.floor(Math.random() * 10),
    evapotranspiration: 3 + Math.random() * 2,
    precipitationProbability: randomCondition.includes("Rain")
      ? 60 + Math.floor(Math.random() * 35)
      : 5 + Math.floor(Math.random() * 15),
    modelConfidence: 85 + Math.floor(Math.random() * 15), // Higher confidence for AI model
  }
})

// Mock Data for Crop-Specific Water Recommendations
export const mockCropTypes = [
  { id: "Teff", name: "Teff", waterDemandFactor: 1.0 },
  { id: "Maize", name: "Maize", waterDemandFactor: 1.2 },
  { id: "Coffee", name: "Coffee", waterDemandFactor: 0.8 },
  { id: "Wheat", name: "Wheat", waterDemandFactor: 1.1 },
  { id: "Barley", name: "Barley", waterDemandFactor: 0.9 },
  { id: "Cotton", name: "Cotton", waterDemandFactor: 1.3 },
]

export const mockSoilTypes = [
  { id: "clay", name: "Clay", waterRetentionFactor: 0.9 },
  { id: "sandy loam", name: "Sandy Loam", waterRetentionFactor: 1.1 },
  { id: "loam", name: "Loam", waterRetentionFactor: 1.0 },
]

export const mockGrowthStages = [
  { id: "seedling", name: "Seedling", waterNeedMultiplier: 0.7 },
  { id: "vegetative", name: "Vegetative", waterNeedMultiplier: 1.0 },
  { id: "flowering", name: "Flowering", waterNeedMultiplier: 1.3 },
  { id: "maturity", name: "Maturity", waterNeedMultiplier: 0.9 },
]

export const cropParameters: Record<string, CropParameters> = {
  Teff: {
    id: "Teff",
    name: "Teff",
    baseWaterNeed: 8, // mm/day
    growthStageMultiplier: {
      seedling: 0.7,
      vegetative: 1.0,
      flowering: 1.2,
      maturity: 0.8,
    },
    soilTypeAdjustment: {
      clay: 0.9,
      "sandy loam": 1.1,
      loam: 1.0,
    },
    criticalMoistureThreshold: 30, // %
  },
  Maize: {
    id: "Maize",
    name: "Maize",
    baseWaterNeed: 10, // mm/day
    growthStageMultiplier: {
      seedling: 0.8,
      vegetative: 1.1,
      flowering: 1.4,
      maturity: 1.0,
    },
    soilTypeAdjustment: {
      clay: 0.95,
      "sandy loam": 1.05,
      loam: 1.0,
    },
    criticalMoistureThreshold: 35, // %
  },
  Coffee: {
    id: "Coffee",
    name: "Coffee",
    baseWaterNeed: 6, // mm/day
    growthStageMultiplier: {
      seedling: 0.6,
      vegetative: 0.9,
      flowering: 1.1,
      maturity: 0.7,
    },
    soilTypeAdjustment: {
      clay: 0.8,
      "sandy loam": 1.2,
      loam: 1.0,
    },
    criticalMoistureThreshold: 25, // %
  },
  Wheat: {
    id: "Wheat",
    name: "Wheat",
    baseWaterNeed: 7, // mm/day
    growthStageMultiplier: {
      seedling: 0.7,
      vegetative: 1.0,
      flowering: 1.1,
      maturity: 0.9,
    },
    soilTypeAdjustment: {
      clay: 0.9,
      "sandy loam": 1.1,
      loam: 1.0,
    },
    criticalMoistureThreshold: 30, // %
  },
  Barley: {
    id: "Barley",
    name: "Barley",
    baseWaterNeed: 6.5, // mm/day
    growthStageMultiplier: {
      seedling: 0.7,
      vegetative: 1.0,
      flowering: 1.1,
      maturity: 0.9,
    },
    soilTypeAdjustment: {
      clay: 0.9,
      "sandy loam": 1.1,
      loam: 1.0,
    },
    criticalMoistureThreshold: 28, // %
  },
  Cotton: {
    id: "Cotton",
    name: "Cotton",
    baseWaterNeed: 12, // mm/day
    growthStageMultiplier: {
      seedling: 0.8,
      vegetative: 1.2,
      flowering: 1.5,
      maturity: 1.1,
    },
    soilTypeAdjustment: {
      clay: 0.95,
      "sandy loam": 1.05,
      loam: 1.0,
    },
    criticalMoistureThreshold: 40, // %
  },
}

export const generateWaterDemandData = (
  cropType: string,
  soilType: string,
  temperature: number,
  precipitation: number,
) => {
  const params = cropParameters[cropType]
  if (!params) return []

  const stages = ["seedling", "vegetative", "flowering", "maturity"]
  return stages.map((stage) => {
    const baseWaterNeed = params.baseWaterNeed
    const growthMultiplier = params.growthStageMultiplier[stage as keyof typeof params.growthStageMultiplier]
    const soilAdjustment = params.soilTypeAdjustment[soilType as keyof typeof params.soilTypeAdjustment]
    let demand = baseWaterNeed * growthMultiplier * soilAdjustment
    if (temperature > 30) demand *= 1.1
    if (temperature < 15) demand *= 0.9
    demand = Math.max(0, demand - precipitation * 0.5)

    return {
      stage: stage.charAt(0).toUpperCase() + stage.slice(1),
      waterDemand: Number.parseFloat(demand.toFixed(1)),
    }
  })
}

// Mock Data for Soil Health AI Analyzer
export const soilHealthThresholds: SoilHealthThresholds = {
  pH: { optimalMin: 6.0, optimalMax: 7.5 },
  nitrogen: { optimalMin: 20 }, // ppm
  phosphorus: { optimalMin: 10 }, // ppm
  potassium: { optimalMin: 15 }, // ppm
  organicMatter: { optimalMin: 3.0 }, // %
}

export const mockSoilSamples: SoilNutrientData[] = [
  {
    farmerId: "farmer-1",
    location: mockFarmers[0].location,
    pH: 5.8,
    nitrogen: 15,
    phosphorus: 8,
    potassium: 12,
    organicMatter: 2.5,
    timestamp: new Date(),
  },
  {
    farmerId: "farmer-2",
    location: mockFarmers[1].location,
    pH: 6.5,
    nitrogen: 25,
    phosphorus: 12,
    potassium: 18,
    organicMatter: 3.5,
    timestamp: new Date(),
  },
  {
    farmerId: "farmer-3",
    location: mockFarmers[2].location,
    pH: 7.8,
    nitrogen: 30,
    phosphorus: 15,
    potassium: 20,
    organicMatter: 4.0,
    timestamp: new Date(),
  },
  {
    farmerId: "farmer-4",
    location: mockFarmers[3].location,
    pH: 6.1,
    nitrogen: 22,
    phosphorus: 9,
    potassium: 16,
    organicMatter: 3.1,
    timestamp: new Date(),
  },
  {
    farmerId: "farmer-5",
    location: mockFarmers[4].location,
    pH: 5.5,
    nitrogen: 18,
    phosphorus: 7,
    potassium: 10,
    organicMatter: 2.8,
    timestamp: new Date(),
  },
]

export const generateSoilNutrientDataForFarmer = (farmerId: string): SoilNutrientData => {
  const farmer = mockFarmers.find((f) => f.id === farmerId)
  if (!farmer) {
    return {
      farmerId: farmerId,
      location: { latitude: 0, longitude: 0, region: "Unknown", woreda: "Unknown" },
      pH: 7.0,
      nitrogen: 20,
      phosphorus: 10,
      potassium: 15,
      organicMatter: 3.0,
      timestamp: new Date(),
    }
  }
  const baseData = mockSoilSamples.find((s) => s.farmerId === farmerId) || mockSoilSamples[0]

  return {
    ...baseData,
    pH: Number.parseFloat((baseData.pH + (Math.random() * 0.4 - 0.2)).toFixed(1)), // +/- 0.2
    nitrogen: Math.round(baseData.nitrogen + (Math.random() * 5 - 2.5)), // +/- 2.5
    phosphorus: Math.round(baseData.phosphorus + (Math.random() * 3 - 1.5)), // +/- 1.5
    potassium: Math.round(baseData.potassium + (Math.random() * 4 - 2)), // +/- 2
    organicMatter: Number.parseFloat((baseData.organicMatter + (Math.random() * 0.5 - 0.25)).toFixed(1)), // +/- 0.25
    timestamp: new Date(), // Update timestamp to current
  }
}

export const getSoilHealthRecommendation = (data: SoilNutrientData): string[] => {
  const recommendations: string[] = []

  // pH analysis
  if (data.pH < soilHealthThresholds.pH.optimalMin) {
    recommendations.push(
      `Soil pH (${data.pH}) is low. Consider adding lime to raise pH for optimal nutrient availability.`,
    )
  } else if (data.pH > soilHealthThresholds.pH.optimalMax) {
    recommendations.push(`Soil pH (${data.pH}) is high. Consider adding sulfur or organic matter to lower pH.`)
  }

  // Nitrogen analysis
  if (data.nitrogen < soilHealthThresholds.nitrogen.optimalMin) {
    recommendations.push(`Nitrogen (${data.nitrogen} ppm) is low. Apply urea or compost before next irrigation.`)
  }

  // Phosphorus analysis
  if (data.phosphorus < soilHealthThresholds.phosphorus.optimalMin) {
    recommendations.push(`Phosphorus (${data.phosphorus} ppm) is low. Incorporate rock phosphate or bone meal.`)
  }

  // Potassium analysis
  if (data.potassium < soilHealthThresholds.potassium.optimalMin) {
    recommendations.push(`Potassium (${data.potassium} ppm) is low. Use potash fertilizers or wood ash.`)
  }

  // Organic Matter analysis
  if (data.organicMatter < soilHealthThresholds.organicMatter.optimalMin) {
    recommendations.push(
      `Organic matter (${data.organicMatter}%) is low. Increase compost, cover cropping, or manure application.`,
    )
  }

  if (recommendations.length === 0) {
    recommendations.push("Soil health is excellent! Continue good management practices.")
  }

  return recommendations
}

"use client"

import { useState } from "react"
import { 
  Home, 
  Droplets, 
  Brain, 
  BarChart3, 
  Users,  
  Settings, 
  Menu, 
  X, 
  CloudRain,
  Scan,
  Cloud,
  MessageCircle,
  Sprout
} from "lucide-react"

import { Button } from "./components/ui/button"
import OverviewPage from "./components/pages/overview-page"
import SoilMonitoringPage from "./components/pages/soil-monitoring-page"
import AIModelsPage from "./components/pages/ai-model-page"
import RecommendationsPage from "./components/pages/recomendation-page"
import WeatherForecastPage from "./components/pages/weather"
import FarmersPage from "./components/pages/farmer-page"
import LandingPage from "./components/pages/landing-page"
import CropRecommendationsPage from "./components/pages/crop-recommendation"
import SoilHealthAnalyzerPage from "./components/pages/soil-health"
import HyperlocalWeatherPage from "./components/pages/hyper-local-page"
import SendMessageCard from "./components/pages/send-page"

const navigationItems = [
  { id: "overview", label: "Overview", icon: Home },
  { id: "soil-monitoring", label: "Soil Monitoring", icon: Droplets },
  { id: "ai-models", label: "AI Models", icon: Brain },
  { id: "recommendations", label: "Recommendations", icon: BarChart3 },
  { id: "weather-forecasting", label: "Weather Forecasting", icon: CloudRain },
  { id: "farmers", label: "Farmers", icon: Users },
  { id: "hyper_local", label: "Hyper Local", icon: Cloud },
  { id: "SoilScan", label: "Soil Scan", icon: Scan },
  { id: "send_message", label: "Send Message", icon: MessageCircle },
  { id: "crop_recommendation", label: "Watering Recommendation", icon: Sprout },
  { id: "settings", label: "Settings", icon: Settings },
]

export default function AppEntry() {
  const [showLandingPage, setShowLandingPage] = useState(true)
  const [currentPage, setCurrentPage] = useState("overview")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleNavigateToDashboard = () => {
    setShowLandingPage(false)
  }

  const renderPageContent = () => {
    switch (currentPage) {
      case "overview":
        return <OverviewPage />
      case "soil-monitoring":
        return <SoilMonitoringPage />
      case "ai-models":
        return <AIModelsPage />
      case "recommendations":
        return <RecommendationsPage />
      case "weather-forecasting":
        return <WeatherForecastPage />
      case "hyper_local":
        return <HyperlocalWeatherPage />
      case "farmers":
        return <FarmersPage />
      case "SoilScan":
        return <SoilHealthAnalyzerPage />
      case "send_message":
        return <SendMessageCard />
      case "crop_recommendation":
        return <CropRecommendationsPage />
      case "settings":
        return <div className="p-6">Settings Page Content</div>
      default:
        return <OverviewPage />
    }
  }

  if (showLandingPage) {
    return <LandingPage onNavigateToDashboard={handleNavigateToDashboard} />
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden" 
          onClick={() => setSidebarOpen(false)} 
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:relative ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between h-16 px-6 border-b">
            <h1 className="text-xl font-bold text-green-700">Smart Irrigation</h1>
            <Button 
              variant="ghost" 
              size="sm" 
              className="lg:hidden" 
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <nav className="flex-1 overflow-y-auto py-4">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id)
                    setSidebarOpen(false)
                  }}
                  className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-50 transition-colors ${
                    currentPage === item.id 
                      ? "bg-green-50 text-green-700 border-r-2 border-green-700" 
                      : "text-gray-700 hover:text-green-600"
                  }`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              )
            })}
          </nav>

          <div className="p-4 border-t">
            <div className="text-xs text-gray-500 p-2">
              Version 1.0.0
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <div className="bg-white shadow-sm border-b">
          <div className="flex items-center justify-between h-16 px-6">
            <Button 
              variant="ghost" 
              size="sm" 
              className="lg:hidden" 
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>

            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-600">
                Ethiopian Smart Irrigation System
              </span>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-y-auto bg-gray-50">
          {renderPageContent()}
        </main>
      </div>
    </div>
  )
}
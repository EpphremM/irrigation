"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Badge } from "../ui/badge"
import { Progress } from "../ui/progress"
import { Brain, TrendingUp, Database, Zap, RefreshCw, Settings, BarChart3 } from "lucide-react"


const mockModelMetrics = {
  accuracy: 94.2,
  precision: 92.8,
  recall: 95.1,
  f1Score: 93.9,
  lastTrainingDate: new Date("2025-08-10"),
  totalPredictions: 15420,
  correctPredictions: 14526,
}

export default function AIModelsPage() {
  const [isTraining, setIsTraining] = useState(false)
  const [selectedModel, setSelectedModel] = useState("irrigation-classifier")

  const handleRetrain = async () => {
    setIsTraining(true)
    // Simulate training process
    await new Promise((resolve) => setTimeout(resolve, 3000))
    setIsTraining(false)
  }

  const models = [
    {
      id: "irrigation-classifier",
      name: "Irrigation Need Classifier",
      type: "Random Forest",
      status: "active",
      accuracy: 94.2,
      lastTrained: "2025-08-9",
      predictions: 15420,
    },
    {
      id: "water-amount-predictor",
      name: "Water Amount Predictor",
      type: "XGBoost Regression",
      status: "active",
      accuracy: 91.7,
      lastTrained: "2024-01-14",
      predictions: 12890,
    },
    {
      id: "moisture-forecaster",
      name: "Soil Moisture Forecaster",
      type: "LSTM Neural Network",
      status: "training",
      accuracy: 88.9,
      lastTrained: "2024-01-10",
      predictions: 8750,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">AI Models Management</h1>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Model Settings
          </Button>
          <Button onClick={handleRetrain} disabled={isTraining} className="bg-green-600 hover:bg-green-700">
            <RefreshCw className={`h-4 w-4 mr-2 ${isTraining ? "animate-spin" : ""}`} />
            {isTraining ? "Training..." : "Retrain Models"}
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Accuracy</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockModelMetrics.accuracy}%</div>
            <Progress value={mockModelMetrics.accuracy} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Precision</CardTitle>
            <BarChart3 className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockModelMetrics.precision}%</div>
            <Progress value={mockModelMetrics.precision} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recall</CardTitle>
            <Zap className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockModelMetrics.recall}%</div>
            <Progress value={mockModelMetrics.recall} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Predictions</CardTitle>
            <Database className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockModelMetrics.totalPredictions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {mockModelMetrics.correctPredictions.toLocaleString()} correct
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active Models</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {models.map((model) => (
              <div
                key={model.id}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedModel === model.id ? "border-green-500 bg-green-50" : "border-gray-200 hover:bg-gray-50"
                }`}
                onClick={() => setSelectedModel(model.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Brain className="h-8 w-8 text-green-600" />
                    <div>
                      <h3 className="font-semibold">{model.name}</h3>
                      <p className="text-sm text-gray-600">{model.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Badge
                      className={
                        model.status === "active"
                          ? "bg-green-100 text-green-800"
                          : model.status === "training"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-gray-100 text-gray-800"
                      }
                    >
                      {model.status}
                    </Badge>
                    <div className="text-right">
                      <p className="font-semibold">{model.accuracy}%</p>
                      <p className="text-sm text-gray-600">Accuracy</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Last Trained</p>
                    <p className="font-medium">{model.lastTrained}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Predictions Made</p>
                    <p className="font-medium">{model.predictions.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Model Type</p>
                    <p className="font-medium">{model.type}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      {selectedModel && (
        <Card>
          <CardHeader>
            <CardTitle>Model Performance Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Performance Metrics</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Accuracy</span>
                    <span className="font-medium">{mockModelMetrics.accuracy}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Precision</span>
                    <span className="font-medium">{mockModelMetrics.precision}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Recall</span>
                    <span className="font-medium">{mockModelMetrics.recall}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>F1 Score</span>
                    <span className="font-medium">{mockModelMetrics.f1Score}%</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Training Information</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Last Training</span>
                    <span className="font-medium">{mockModelMetrics.lastTrainingDate.toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Total Predictions</span>
                    <span className="font-medium">{mockModelMetrics.totalPredictions.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Correct Predictions</span>
                    <span className="font-medium">{mockModelMetrics.correctPredictions.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Success Rate</span>
                    <span className="font-medium">
                      {((mockModelMetrics.correctPredictions / mockModelMetrics.totalPredictions) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

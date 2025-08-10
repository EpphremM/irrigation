"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Badge } from "../ui/badge"
import { Droplets, Cloud, MapPin, RefreshCw, AlertCircle } from "lucide-react"


const mockSoilData= [
{
    id: "6",
    location: {
      latitude: 4.7677,
      longitude: 38.3166,
      region: "Borena",
      woreda: "Bale",
    },
    moistureLevel: 25,
    timestamp: new Date(),
    source: "satellite",
  },
  {
    id: "1",
    location: {
      latitude: 9.0054,
      longitude: 38.7636,
      region: "Addis Ababa",
      woreda: "Bole",
    },
    moistureLevel: 25,
    timestamp: new Date(),
    source: "satellite",
  },
  {
    id: "2",
    location: {
      latitude: 11.5942,
      longitude: 37.3914,
      region: "Amhara",
      woreda: "Bahir Dar",
    },
    moistureLevel: 45,
    timestamp: new Date(),
    source: "sensor",
  },
  {
    id: "3",
    location: {
      latitude: 8.5569,
      longitude: 39.2911,
      region: "Oromia",
      woreda: "Adama",
    },
    moistureLevel: 15,
    timestamp: new Date(),
    source: "satellite",
  },
  // New drought-prone regions
  {
    id: "4",
    location: {
      latitude: 11.9772,
      longitude: 41.7682,
      region: "Afar",
      woreda: "Asayita",
    },
    moistureLevel: 10,
    timestamp: new Date(),
    source: "satellite",
  },
  {
    id: "5",
    location: {
      latitude: 8.4750,
      longitude: 44.0490,
      region: "Somali",
      woreda: "Jijiga",
    },
    moistureLevel: 12,
    timestamp: new Date(),
    source: "sensor",
  },
  {
    id: "7",
    location: {
      latitude: 5.9333,
      longitude: 39.6167,
      region: "Borena",
      woreda: "Yabelo",
    },
    moistureLevel: 8,
    timestamp: new Date(),
    source: "satellite",
  },
  {
    id: "8",
    location: {
      latitude: 6.4167,
      longitude: 42.0667,
      region: "Somali",
      woreda: "Gode",
    },
    moistureLevel: 5,
    timestamp: new Date(),
    source: "sensor",
  },
  {
    id: "9",
    location: {
      latitude: 12.6000,
      longitude: 39.0500,
      region: "Tigray",
      woreda: "Mekelle",
    },
    moistureLevel: 18,
    timestamp: new Date(),
    source: "satellite",
  },
  {
    id: "10",
    location: {
      latitude: 10.7333,
      longitude: 37.2667,
      region: "Amhara",
      woreda: "Debre Markos",
    },
    moistureLevel: 20,
    timestamp: new Date(),
    source: "sensor",
  },
]

export default function SoilMonitoringPage() {
  const [selectedRegion, setSelectedRegion] = useState<string>("all")
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = async () => {
    setIsRefreshing(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsRefreshing(false)
  }

  const getMoistureStatus = (level: number) => {
    if (level < 20) return { status: "critical", color: "bg-red-100 text-red-800", label: "Critical" }
    if (level < 35) return { status: "low", color: "bg-yellow-100 text-yellow-800", label: "Low" }
    if (level < 60) return { status: "optimal", color: "bg-green-100 text-green-800", label: "Optimal" }
    return { status: "high", color: "bg-blue-100 text-blue-800", label: "High" }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Soil Monitoring</h1>
        <div className="flex space-x-2">
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="all">All Regions</option>
            <option value="addis-ababa">Addis Ababa</option>
            <option value="amhara">Amhara</option>
            <option value="oromia">Oromia</option>
            <option value="snnp">SNNP</option>
          </select>
          <Button onClick={handleRefresh} disabled={isRefreshing} className="bg-green-600 hover:bg-green-700">
            <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
            Refresh Data
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Moisture</CardTitle>
            <Droplets className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28.3%</div>
            <p className="text-xs text-muted-foreground">Across all monitored areas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Areas</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">12</div>
            <p className="text-xs text-muted-foreground">Require immediate irrigation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Data Sources</CardTitle>
            <Cloud className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Satellite + Ground sensors</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Last Update</CardTitle>
            <RefreshCw className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2h ago</div>
            <p className="text-xs text-muted-foreground">Next update in 4h</p>
          </CardContent>
        </Card>
      </div>

      {/* Soil Moisture Data Table */}
      <Card>
        <CardHeader>
          <CardTitle>Real-time Soil Moisture Data</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Location</th>
                  <th className="text-left py-3 px-4">Coordinates</th>
                  <th className="text-left py-3 px-4">Moisture Level</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Data Source</th>
                  <th className="text-left py-3 px-4">Last Updated</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockSoilData.map((data) => {
                  const moistureStatus = getMoistureStatus(data.moistureLevel)
                  return (
                    <tr key={data.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium">{data.location.region}</p>
                          <p className="text-sm text-gray-600">{data.location.woreda}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="h-3 w-3 mr-1" />
                          {data.location.latitude.toFixed(4)}, {data.location.longitude.toFixed(4)}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <Droplets className="h-4 w-4 mr-2 text-blue-500" />
                          <span className="font-medium">{data.moistureLevel}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={moistureStatus.color}>{moistureStatus.label}</Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="outline">{data.source === "satellite" ? "Satellite" : "Ground Sensor"}</Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{data.timestamp.toLocaleTimeString()}</td>
                      <td className="py-3 px-4">
                        <Button size="sm" variant="outline">
                          View Details
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

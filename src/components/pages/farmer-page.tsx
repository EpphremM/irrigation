"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Badge } from "../ui/badge"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Switch } from "../ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import {
  Users,
  MapPin,
  Phone,
  Plus,
  Search,
  Edit,
  Sprout,
  Sun,
  Moon,
  Eye,
  MessageSquare,
  Calendar,
  Activity,
  TrendingUp,
  Filter,
  Download,
  Upload,
} from "lucide-react"
import type { Farmer } from "../../types/irrigation"

const mockFarmers: Farmer[] = [
  {
    id: "1",
    name: "Alemayehu Tadesse",
    phoneNumber: "+251911234567",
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
  {
    id: "4",
    name: "Meron Assefa",
    phoneNumber: "+251944567890",
    location: {
      latitude: 13.4967,
      longitude: 39.4755,
      region: "Tigray",
      woreda: "Mekelle",
    },
    crops: ["Barley", "Sorghum"],
    farmSize: 1.5,
    preferredLanguage: "tigrinya",
    registrationDate: new Date("2024-01-12"),
    primaryCrop: "Barley",
  },
  {
    id: "5",
    name: "Kebede Worku",
    phoneNumber: "+251955678901",
    location: {
      latitude: 7.6667,
      longitude: 36.5833,
      region: "Oromia",
      woreda: "Jimma",
    },
    crops: ["Coffee", "Maize"],
    farmSize: 4.1,
    preferredLanguage: "oromo",
    registrationDate: new Date("2024-01-08"),
    primaryCrop: "Coffee",
  },
]

export default function FarmersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [selectedCrop, setSelectedCrop] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [selectedFarmer, setSelectedFarmer] = useState<Farmer | null>(null)
  const [isDark, setIsDark] = useState(false)
  const [sortBy, setSortBy] = useState<"name" | "farmSize" | "registrationDate">("name")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")

  // New farmer form state
  const [newFarmer, setNewFarmer] = useState({
    name: "",
    phoneNumber: "",
    region: "",
    woreda: "",
    crops: [] as string[],
    farmSize: "",
    preferredLanguage: "amharic",
  })

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  const filteredFarmers = mockFarmers
    .filter((farmer) => {
      const matchesSearch =
        farmer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        farmer.location.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
        farmer.location.woreda.toLowerCase().includes(searchTerm.toLowerCase()) ||
        farmer.phoneNumber.includes(searchTerm)

      const matchesRegion = selectedRegion === "all" || farmer.location.region === selectedRegion
      const matchesCrop =
        selectedCrop === "all" || farmer.crops.some((crop) => crop.toLowerCase().includes(selectedCrop.toLowerCase()))

      return matchesSearch && matchesRegion && matchesCrop
    })
    .sort((a, b) => {
      let aValue: any, bValue: any

      switch (sortBy) {
        case "name":
          aValue = a.name
          bValue = b.name
          break
        case "farmSize":
          aValue = a.farmSize
          bValue = b.farmSize
          break
        case "registrationDate":
          aValue = a.registrationDate
          bValue = b.registrationDate
          break
        default:
          aValue = a.name
          bValue = b.name
      }

      if (sortOrder === "asc") {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

  const getLanguageBadge = (language: string) => {
    const colors = {
      amharic: "bg-blue-100 text-blue-800 border-blue-200",
      oromo: "bg-green-100 text-green-800 border-green-200",
      tigrinya: "bg-purple-100 text-purple-800 border-purple-200",
      english: "bg-gray-100 text-gray-800 border-gray-200",
    }
    return (
      <Badge className={`${colors[language as keyof typeof colors] || colors.english} border`}>
        {language.charAt(0).toUpperCase() + language.slice(1)}
      </Badge>
    )
  }

  const getCropBadgeColor = (crop: string) => {
    const colors: { [key: string]: string } = {
      Teff: "bg-yellow-100 text-yellow-800 border-yellow-200",
      Maize: "bg-orange-100 text-orange-800 border-orange-200",
      Coffee: "bg-amber-100 text-amber-800 border-amber-200",
      Wheat: "bg-emerald-100 text-emerald-800 border-emerald-200",
      Barley: "bg-lime-100 text-lime-800 border-lime-200",
      Sorghum: "bg-red-100 text-red-800 border-red-200",
    }
    return colors[crop] || "bg-gray-100 text-gray-800 border-gray-200"
  }

  const handleAddFarmer = () => {
    // Add farmer logic here
    console.log("Adding farmer:", newFarmer)
    setIsAddDialogOpen(false)
    setNewFarmer({
      name: "",
      phoneNumber: "",
      region: "",
      woreda: "",
      crops: [],
      farmSize: "",
      preferredLanguage: "amharic",
    })
  }

  const handleViewFarmer = (farmer: Farmer) => {
    setSelectedFarmer(farmer)
    setIsViewDialogOpen(true)
  }

  const handleEditFarmer = (farmer: Farmer) => {
    setSelectedFarmer(farmer)
    setIsEditDialogOpen(true)
  }

  const uniqueRegions = [...new Set(mockFarmers.map((f) => f.location.region))]
  const uniqueCrops = [...new Set(mockFarmers.flatMap((f) => f.crops))]

  // Statistics
  const stats = {
    totalFarmers: mockFarmers.length,
    totalFarmArea: mockFarmers.reduce((sum, farmer) => sum + farmer.farmSize, 0),
    activeRegions: new Set(mockFarmers.map((f) => f.location.region)).size,
    avgFarmSize: mockFarmers.reduce((sum, farmer) => sum + farmer.farmSize, 0) / mockFarmers.length,
    recentRegistrations: mockFarmers.filter((f) => {
      const oneWeekAgo = new Date()
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)
      return f.registrationDate > oneWeekAgo
    }).length,
  }

  return (
    <div className={`space-y-6 transition-colors duration-300 ${isDark ? "dark" : ""}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Farmers Management</h1>
          <p className={`text-sm mt-1 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Manage {mockFarmers.length} registered farmers across {stats.activeRegions} regions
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
              <Upload className="h-4 w-4 mr-2" />
              Import
            </Button>
            <Button variant="outline" className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-green-600 hover:bg-green-700 shadow-lg">
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Farmer
                </Button>
              </DialogTrigger>
              <DialogContent className={`max-w-2xl ${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
                <DialogHeader>
                  <DialogTitle className={isDark ? "text-white" : "text-gray-900"}>Add New Farmer</DialogTitle>
                  <DialogDescription className={isDark ? "text-gray-300" : "text-gray-600"}>
                    Register a new farmer in the irrigation advisory system.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-6 py-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className={isDark ? "text-gray-300" : "text-gray-700"}>
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        value={newFarmer.name}
                        onChange={(e) => setNewFarmer({ ...newFarmer, name: e.target.value })}
                        className={isDark ? "bg-gray-700 border-gray-600 text-white" : ""}
                        placeholder="Enter farmer's full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className={isDark ? "text-gray-300" : "text-gray-700"}>
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        value={newFarmer.phoneNumber}
                        onChange={(e) => setNewFarmer({ ...newFarmer, phoneNumber: e.target.value })}
                        className={isDark ? "bg-gray-700 border-gray-600 text-white" : ""}
                        placeholder="+251911234567"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="region" className={isDark ? "text-gray-300" : "text-gray-700"}>
                        Region
                      </Label>
                      <Select
                        value={newFarmer.region}
                        onValueChange={(value) => setNewFarmer({ ...newFarmer, region: value })}
                      >
                        <SelectTrigger className={isDark ? "bg-gray-700 border-gray-600 text-white" : ""}>
                          <SelectValue placeholder="Select region" />
                        </SelectTrigger>
                        <SelectContent className={isDark ? "bg-gray-700 border-gray-600" : ""}>
                          {uniqueRegions.map((region) => (
                            <SelectItem
                              key={region}
                              value={region}
                              className={isDark ? "text-white hover:bg-gray-600" : ""}
                            >
                              {region}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="woreda" className={isDark ? "text-gray-300" : "text-gray-700"}>
                        Woreda
                      </Label>
                      <Input
                        id="woreda"
                        value={newFarmer.woreda}
                        onChange={(e) => setNewFarmer({ ...newFarmer, woreda: e.target.value })}
                        className={isDark ? "bg-gray-700 border-gray-600 text-white" : ""}
                        placeholder="Enter woreda name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="farmSize" className={isDark ? "text-gray-300" : "text-gray-700"}>
                        Farm Size (hectares)
                      </Label>
                      <Input
                        id="farmSize"
                        type="number"
                        step="0.1"
                        value={newFarmer.farmSize}
                        onChange={(e) => setNewFarmer({ ...newFarmer, farmSize: e.target.value })}
                        className={isDark ? "bg-gray-700 border-gray-600 text-white" : ""}
                        placeholder="2.5"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="language" className={isDark ? "text-gray-300" : "text-gray-700"}>
                        Preferred Language
                      </Label>
                      <Select
                        value={newFarmer.preferredLanguage}
                        onValueChange={(value) => setNewFarmer({ ...newFarmer, preferredLanguage: value })}
                      >
                        <SelectTrigger className={isDark ? "bg-gray-700 border-gray-600 text-white" : ""}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className={isDark ? "bg-gray-700 border-gray-600" : ""}>
                          <SelectItem value="amharic" className={isDark ? "text-white hover:bg-gray-600" : ""}>
                            Amharic
                          </SelectItem>
                          <SelectItem value="oromo" className={isDark ? "text-white hover:bg-gray-600" : ""}>
                            Oromo
                          </SelectItem>
                          <SelectItem value="tigrinya" className={isDark ? "text-white hover:bg-gray-600" : ""}>
                            Tigrinya
                          </SelectItem>
                          <SelectItem value="english" className={isDark ? "text-white hover:bg-gray-600" : ""}>
                            English
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setIsAddDialogOpen(false)}
                    className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleAddFarmer} className="bg-green-600 hover:bg-green-700">
                    Add Farmer
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {/* Enhanced Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card
          className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} border-l-4 border-l-blue-500 shadow-lg`}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-600"}`}>
              Total Farmers
            </CardTitle>
            <Users className="h-8 w-8 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{stats.totalFarmers}</div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>
              +{stats.recentRegistrations} this week
            </p>
          </CardContent>
        </Card>

        <Card
          className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} border-l-4 border-l-green-500 shadow-lg`}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-600"}`}>
              Total Farm Area
            </CardTitle>
            <Sprout className="h-8 w-8 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
              {stats.totalFarmArea.toFixed(1)} ha
            </div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>Under management</p>
          </CardContent>
        </Card>

        <Card
          className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} border-l-4 border-l-purple-500 shadow-lg`}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-600"}`}>
              Active Regions
            </CardTitle>
            <MapPin className="h-8 w-8 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{stats.activeRegions}</div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>Coverage areas</p>
          </CardContent>
        </Card>

        <Card
          className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} border-l-4 border-l-orange-500 shadow-lg`}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-600"}`}>
              Avg Farm Size
            </CardTitle>
            <TrendingUp className="h-8 w-8 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
              {stats.avgFarmSize.toFixed(1)} ha
            </div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>Per farmer</p>
          </CardContent>
        </Card>

        <Card
          className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} border-l-4 border-l-cyan-500 shadow-lg`}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-600"}`}>
              Crop Diversity
            </CardTitle>
            <Activity className="h-8 w-8 text-cyan-500" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{uniqueCrops.length}</div>
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-muted-foreground"}`}>Different crops</p>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Search and Filter */}
      <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-lg`}>
        <CardHeader>
          <CardTitle className={`flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"}`}>
            <Filter className="h-5 w-5 text-green-600" />
            Search & Filter
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search farmers by name, region, woreda, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`pl-10 ${isDark ? "bg-gray-700 border-gray-600 text-white" : ""} focus:ring-2 focus:ring-green-500`}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className={`w-40 ${isDark ? "bg-gray-700 border-gray-600 text-white" : ""}`}>
                  <SelectValue placeholder="All Regions" />
                </SelectTrigger>
                <SelectContent className={isDark ? "bg-gray-700 border-gray-600" : ""}>
                  <SelectItem value="all" className={isDark ? "text-white hover:bg-gray-600" : ""}>
                    All Regions
                  </SelectItem>
                  {uniqueRegions.map((region) => (
                    <SelectItem key={region} value={region} className={isDark ? "text-white hover:bg-gray-600" : ""}>
                      {region}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedCrop} onValueChange={setSelectedCrop}>
                <SelectTrigger className={`w-40 ${isDark ? "bg-gray-700 border-gray-600 text-white" : ""}`}>
                  <SelectValue placeholder="All Crops" />
                </SelectTrigger>
                <SelectContent className={isDark ? "bg-gray-700 border-gray-600" : ""}>
                  <SelectItem value="all" className={isDark ? "text-white hover:bg-gray-600" : ""}>
                    All Crops
                  </SelectItem>
                  {uniqueCrops.map((crop) => (
                    <SelectItem key={crop} value={crop} className={isDark ? "text-white hover:bg-gray-600" : ""}>
                      {crop}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={sortBy}
                onValueChange={(value: "name" | "farmSize" | "registrationDate") => setSortBy(value)}
              >
                <SelectTrigger className={`w-40 ${isDark ? "bg-gray-700 border-gray-600 text-white" : ""}`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className={isDark ? "bg-gray-700 border-gray-600" : ""}>
                  <SelectItem value="name" className={isDark ? "text-white hover:bg-gray-600" : ""}>
                    Sort by Name
                  </SelectItem>
                  <SelectItem value="farmSize" className={isDark ? "text-white hover:bg-gray-600" : ""}>
                    Sort by Farm Size
                  </SelectItem>
                  <SelectItem value="registrationDate" className={isDark ? "text-white hover:bg-gray-600" : ""}>
                    Sort by Date
                  </SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}
              >
                {sortOrder === "asc" ? "↑" : "↓"}
              </Button>
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            Showing {filteredFarmers.length} of {mockFarmers.length} farmers
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Farmers Table */}
      <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"} shadow-lg`}>
        <CardHeader>
          <CardTitle className={`flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"}`}>
            <Users className="h-5 w-5 text-green-600" />
            Registered Farmers ({filteredFarmers.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className={isDark ? "border-gray-700" : ""}>
                  <TableHead className={isDark ? "text-gray-300" : ""}>Name</TableHead>
                  <TableHead className={isDark ? "text-gray-300" : ""}>Location</TableHead>
                  <TableHead className={isDark ? "text-gray-300" : ""}>Contact</TableHead>
                  <TableHead className={isDark ? "text-gray-300" : ""}>Crops</TableHead>
                  <TableHead className={isDark ? "text-gray-300" : ""}>Farm Size</TableHead>
                  <TableHead className={isDark ? "text-gray-300" : ""}>Language</TableHead>
                  <TableHead className={isDark ? "text-gray-300" : ""}>Registered</TableHead>
                  <TableHead className={isDark ? "text-gray-300" : ""}>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFarmers.map((farmer) => (
                  <TableRow
                    key={farmer.id}
                    className={`${isDark ? "border-gray-700 hover:bg-gray-700" : "hover:bg-gray-50"} transition-colors`}
                  >
                    <TableCell className={`font-medium ${isDark ? "text-gray-200" : "text-gray-900"}`}>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-green-600 dark:text-green-400">
                            {farmer.name.charAt(0)}
                          </span>
                        </div>
                        {farmer.name}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-gray-400" />
                        <span className={`text-sm ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                          {farmer.location.region}, {farmer.location.woreda}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Phone className="h-3 w-3 text-gray-400" />
                        <span className={`text-sm ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                          {farmer.phoneNumber}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {farmer.crops.map((crop, index) => (
                          <Badge key={index} className={`${getCropBadgeColor(crop)} border text-xs`}>
                            {crop}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Sprout className="h-3 w-3 text-green-500" />
                        <span className={`font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                          {farmer.farmSize} ha
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>{getLanguageBadge(farmer.preferredLanguage)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-gray-400" />
                        <span className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                          {farmer.registrationDate.toLocaleDateString()}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-1">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleViewFarmer(farmer)}
                          className={`h-8 ${isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}`}
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEditFarmer(farmer)}
                          className={`h-8 ${isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}`}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className={`h-8 ${isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}`}
                        >
                          <MessageSquare className="h-3 w-3" />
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

      {/* View Farmer Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className={`max-w-2xl ${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
          <DialogHeader>
            <DialogTitle className={`flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"}`}>
              <Users className="h-5 w-5 text-green-600" />
              Farmer Details
            </DialogTitle>
          </DialogHeader>
          {selectedFarmer && (
            <div className="space-y-6">
              <div className={`p-4 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-50"}`}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {selectedFarmer.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className={`text-xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
                      {selectedFarmer.name}
                    </h3>
                    <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                      Registered on {selectedFarmer.registrationDate.toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                      Contact Information
                    </Label>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span className={isDark ? "text-gray-300" : "text-gray-700"}>{selectedFarmer.phoneNumber}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span className={isDark ? "text-gray-300" : "text-gray-700"}>
                          {selectedFarmer.location.region}, {selectedFarmer.location.woreda}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                      Farm Information
                    </Label>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center gap-2">
                        <Sprout className="h-4 w-4 text-green-500" />
                        <span className={isDark ? "text-gray-300" : "text-gray-700"}>
                          {selectedFarmer.farmSize} hectares
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-blue-500" />
                        <span className={isDark ? "text-gray-300" : "text-gray-700"}>
                          Primary crop: {selectedFarmer.primaryCrop}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                      Crops Grown
                    </Label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {selectedFarmer.crops.map((crop, index) => (
                        <Badge key={index} className={`${getCropBadgeColor(crop)} border`}>
                          {crop}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                      Preferred Language
                    </Label>
                    <div className="mt-2">{getLanguageBadge(selectedFarmer.preferredLanguage)}</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEditFarmer(selectedFarmer)}
                    className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}
                  >
                    <Edit className="h-4 w-4 mr-1" />
                    Edit Details
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}
                  >
                    <MessageSquare className="h-4 w-4 mr-1" />
                    Send Message
                  </Button>
                </div>
                <Button onClick={() => setIsViewDialogOpen(false)} className="bg-green-600 hover:bg-green-700">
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

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Switch } from "../ui/switch"
import { Input } from "../ui/input"
import { Textarea } from "../ui/textarea"
import { Badge } from "../ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"
import { Loader2, CheckCircle, XCircle, Send, Sun, Moon, History, Users, Search, Calendar, Clock, Phone, Edit3, Trash2, Plus } from 'lucide-react'

interface Farmer {
  id: string
  name: string
  phoneNumber: string
  location: string
  cropType: string
  lastContact?: string
}

interface SentMessage {
  id: string
  farmerId: string
  farmerName: string
  message: string
  timestamp: string
  status: "sent" | "delivered" | "failed"
  messageType: string
}

interface MessageTemplate {
  id: string
  name: string
  content: string
  category: string
}

export default function SendMessageCard() {
  const [isDark, setIsDark] = useState(false)
  const [farmers] = useState<Farmer[]>([
    {
      id: "1",
      name: "Alemayehu Tadesse",
      phoneNumber: "+251938413473",
      location: "Oromia, Adama",
      cropType: "Teff",
      lastContact: "2024-01-15"
    },
    {
      id: "2",
      name: "Tigist Bekele",
      phoneNumber: "+251922345678",
      location: "Amhara, Bahir Dar",
      cropType: "Wheat",
      lastContact: "2024-01-14"
    },
    {
      id: "3",
      name: "Dawit Haile",
      phoneNumber: "+251933456789",
      location: "SNNP, Hawassa",
      cropType: "Maize",
      lastContact: "2024-01-13"
    },
    {
      id: "4",
      name: "Meron Assefa",
      phoneNumber: "+251911234567",
      location: "Tigray, Mekelle",
      cropType: "Barley",
      lastContact: "2024-01-12"
    },
    {
      id: "5",
      name: "Kebede Worku",
      phoneNumber: "+251944567890",
      location: "Oromia, Jimma",
      cropType: "Coffee",
      lastContact: "2024-01-11"
    }
  ])

  const [messageTemplates] = useState<MessageTemplate[]>([
    {
      id: "1",
      name: "Daily Weather Update",
      content: "ሰላም ፣ , የዛሬው የአየር ሁኔታ፡. ከፊል ፀሀያማ ስለ ሆነ ማሳዎን ውሃ  ያጠጡ። :ደህንነትዎ የተጠበቀ ይሁን።ብራይት ቴክኖሎጂዎች ነን።!",
      category: "Weather"
    },
    {
      id: "2",
      name: "Soil Moisture Alert",
      content: "ሰላም ፡ እሪሻዎን ውሃ የምታጠጡበት ሰዓት ነው ።2000mm ውሃ ያጠጡ።ደህንነትዎ የተጠበቀ ይሁን።ብራይት ቴክኖሎጂዎች ነን።",
      category: "Soil"
    },
    {
      id: "3",
      name: "Irrigation Reminder",
      content: "ሰላም ፦ ዛሬ የማሳዎ አፈር እርጥበት ዝቅተኛ ነው ። እባክዎ ማሳዎን ውሃ ያጠጡ፥ደህንነትዎ የተጠበቀ ይሁን።ብራይት ቴክኖሎጂዎች ነን።",
      category: "Irrigation"
    },
    {
      id: "4",
      name: "Pest Alert",
      content: "ሰላም :በእርስዎ አካባቢ የተባይ እንቅስቃሴ ተገኝቷል። የእርስዎን ሰብል ይፈትሹ እና የመከላከያ እርምጃዎችን ይተግብሩ።ደህንነትዎ የተጠበቀ ይሁን።ብራይት ቴክኖሎጂዎች ነን።",
      category: "Alert"
    }
  ])

  const [selectedFarmers, setSelectedFarmers] = useState<Set<string>>(new Set())
  const [sendingStatus, setSendingStatus] = useState<Map<string, { status: "idle" | "sending" | "success" | "error"; message: string }>>(new Map())
  const [isBulkSending, setIsBulkSending] = useState(false)
  const [lastSendDate, setLastSendDate] = useState<string | null>(null)
  const [customMessage, setCustomMessage] = useState("")
  const [selectedTemplate, setSelectedTemplate] = useState<MessageTemplate | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCrop, setFilterCrop] = useState("all")
  
  // Mock sent messages history
  const [sentMessages, setSentMessages] = useState<SentMessage[]>([
    {
      id: "1",
      farmerId: "1",
      farmerName: "Alemayehu Tadesse",
      message: "Hello Alemayehu, today's weather forecast shows 25°C with 60% humidity. Consider light irrigation.",
      timestamp: "2024-01-15 09:30",
      status: "delivered",
      messageType: "Weather Update"
    },
    {
      id: "2",
      farmerId: "2",
      farmerName: "Tigist Bekele",
      message: "Hi Tigist, your soil moisture is at 35%. Consider irrigation for optimal crop growth.",
      timestamp: "2024-01-15 08:15",
      status: "sent",
      messageType: "Soil Alert"
    },
    {
      id: "3",
      farmerId: "3",
      farmerName: "Dawit Haile",
      message: "Dear Dawit, it's time to irrigate your Maize field. Apply 12mm of water today.",
      timestamp: "2024-01-14 16:45",
      status: "delivered",
      messageType: "Irrigation Reminder"
    }
  ])

  const [messageTypes] = useState([
    "Soil & Weather Updates",
    "Soil & Climate Insights", 
    "Soil & Irrigation Tips",
    "Soil Forecast & Recommendations",
    "Soil pH, Weather & Water Advice"
  ])

  const [selectedMessageTypes, setSelectedMessageTypes] = useState<Set<string>>(new Set())

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  // Mock send function
  const sendSMS = async (phoneNumber: string, message: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log(`Sending to ${phoneNumber}: ${message}`)
    return Math.random() > 0.1 // 90% success rate
  }

  const handleSendMessage = async (farmer: Farmer, message?: string) => {
    setSendingStatus(prev => new Map(prev).set(farmer.id, { status: "sending", message: "Sending..." }))
    
    const messageToSend = message || customMessage || `Hello ${farmer.name}, this is your daily farming advice. Check your ${farmer.cropType} fields today!`
    const success = await sendSMS(farmer.phoneNumber, messageToSend)
    
    setSendingStatus(prev => new Map(prev).set(farmer.id, {
      status: success ? "success" : "error",
      message: success ? "Message sent!" : "Failed to send"
    }))

    if (success) {
      setLastSendDate(new Date().toISOString().split("T")[0])
      // Add to sent messages history
      const newMessage: SentMessage = {
        id: Date.now().toString(),
        farmerId: farmer.id,
        farmerName: farmer.name,
        message: messageToSend,
        timestamp: new Date().toLocaleString(),
        status: "sent",
        messageType: selectedTemplate?.category || "Custom"
      }
      setSentMessages(prev => [newMessage, ...prev])
    }
  }

  const handleSendBulkMessages = async () => {
    if (selectedFarmers.size === 0) {
      alert("Please select at least one farmer")
      return
    }

    setIsBulkSending(true)
    let successCount = 0

    for (const farmerId of selectedFarmers) {
      const farmer = farmers.find(f => f.id === farmerId)
      if (farmer) {
        const success = await handleSendMessage(farmer)
        if (success) successCount++
      }
    }

    setIsBulkSending(false)
    alert(`${successCount}/${selectedFarmers.size} messages sent successfully!`)
  }

  const toggleFarmerSelection = (farmerId: string) => {
    const newSelection = new Set(selectedFarmers)
    if (newSelection.has(farmerId)) {
      newSelection.delete(farmerId)
    } else {
      newSelection.add(farmerId)
    }
    setSelectedFarmers(newSelection)
  }

  const selectAllFarmers = () => {
    if (selectedFarmers.size === filteredFarmers.length) {
      setSelectedFarmers(new Set())
    } else {
      setSelectedFarmers(new Set(filteredFarmers.map(f => f.id)))
    }
  }

  const filteredFarmers = farmers.filter(farmer => {
    const matchesSearch = farmer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         farmer.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCrop = filterCrop === "all" || farmer.cropType.toLowerCase() === filterCrop.toLowerCase()
    return matchesSearch && matchesCrop
  })

  const uniqueCrops = [...new Set(farmers.map(f => f.cropType))]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered": return <CheckCircle className="h-4 w-4 text-green-500" />
      case "sent": return <Clock className="h-4 w-4 text-blue-500" />
      case "failed": return <XCircle className="h-4 w-4 text-red-500" />
      default: return null
    }
  }

  return (
    <div className={`space-y-6 transition-colors duration-300 ${isDark ? "dark" : ""}`}>
      <div className="flex items-center justify-between">
        <h1 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
          Send Messages to Farmers
        </h1>
        <div className="flex items-center space-x-2">
          <Sun className="h-4 w-4" />
          <Switch checked={isDark} onCheckedChange={setIsDark} className="data-[state=checked]:bg-green-600" />
          <Moon className="h-4 w-4" />
        </div>
      </div>

      <Tabs defaultValue="send" className="w-full">
        <TabsList className={`grid w-full grid-cols-3 ${isDark ? "bg-gray-800" : ""}`}>
          <TabsTrigger value="send" className={isDark ? "data-[state=active]:bg-gray-700" : ""}>
            <Send className="h-4 w-4 mr-2" />
            Send Messages
          </TabsTrigger>
          <TabsTrigger value="history" className={isDark ? "data-[state=active]:bg-gray-700" : ""}>
            <History className="h-4 w-4 mr-2" />
            Message History
          </TabsTrigger>
          <TabsTrigger value="templates" className={isDark ? "data-[state=active]:bg-gray-700" : ""}>
            <Edit3 className="h-4 w-4 mr-2" />
            Templates
          </TabsTrigger>
        </TabsList>

        <TabsContent value="send" className="space-y-6">
          {/* Message Type Selection */}
          <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
            <CardHeader>
              <CardTitle className={`${isDark ? "text-white" : "text-gray-900"}`}>Message Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {messageTypes.map((type, index) => (
                  <label key={index} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="form-checkbox h-4 w-4 text-green-600"
                      checked={selectedMessageTypes.has(type)}
                      onChange={() => {
                        const newTypes = new Set(selectedMessageTypes)
                        if (newTypes.has(type)) {
                          newTypes.delete(type)
                        } else {
                          newTypes.add(type)
                        }
                        setSelectedMessageTypes(newTypes)
                      }}
                    />
                    <span className={`text-sm ${isDark ? "text-gray-300" : "text-gray-700"}`}>{type}</span>
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Message Composition */}
          <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
            <CardHeader>
              <CardTitle className={`${isDark ? "text-white" : "text-gray-900"}`}>Compose Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                    Select Template
                  </label>
                  <select
                    className={`w-full p-2 border rounded-md ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}
                    value={selectedTemplate?.id || ""}
                    onChange={(e) => {
                      const template = messageTemplates.find(t => t.id === e.target.value)
                      setSelectedTemplate(template || null)
                      if (template) setCustomMessage(template.content)
                    }}
                  >
                    <option value="">Select a template...</option>
                    {messageTemplates.map(template => (
                      <option key={template.id} value={template.id}>{template.name}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end">
                  <Badge variant="outline" className="text-xs">
                    {selectedTemplate?.category || "Custom"}
                  </Badge>
                </div>
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                  Custom Message
                </label>
                <Textarea
                  placeholder="Type your custom message here..."
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  className={`min-h-[100px] ${isDark ? "bg-gray-700 border-gray-600 text-white" : ""}`}
                />
                <p className={`text-xs mt-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                  Use {"{name}"}, {"{crop}"}, {"{location}"} for personalization
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Farmer Selection */}
          <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
            <CardHeader>
              <CardTitle className={`flex items-center justify-between ${isDark ? "text-white" : "text-gray-900"}`}>
                <span>Select Farmers ({selectedFarmers.size} selected)</span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={selectAllFarmers}
                    className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : ""}
                  >
                    <Users className="h-4 w-4 mr-1" />
                    {selectedFarmers.size === filteredFarmers.length ? "Deselect All" : "Select All"}
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search and Filter */}
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search farmers..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className={`pl-10 ${isDark ? "bg-gray-700 border-gray-600 text-white" : ""}`}
                    />
                  </div>
                </div>
                <div>
                  <select
                    value={filterCrop}
                    onChange={(e) => setFilterCrop(e.target.value)}
                    className={`p-2 border rounded-md ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}
                  >
                    <option value="all">All Crops</option>
                    {uniqueCrops.map(crop => (
                      <option key={crop} value={crop}>{crop}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Farmers List */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredFarmers.map(farmer => {
                  const status = sendingStatus.get(farmer.id) || { status: "idle", message: "" }
                  const isSelected = selectedFarmers.has(farmer.id)
                  
                  return (
                    <div
                      key={farmer.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        isSelected
                          ? isDark ? "bg-green-900 border-green-600" : "bg-green-50 border-green-300"
                          : isDark ? "bg-gray-700 border-gray-600 hover:bg-gray-600" : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                      }`}
                      onClick={() => toggleFarmerSelection(farmer.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>
                            {farmer.name}
                          </h3>
                          <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                            <Phone className="h-3 w-3 inline mr-1" />
                            {farmer.phoneNumber}
                          </p>
                          <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                            {farmer.location} • {farmer.cropType}
                          </p>
                          {farmer.lastContact && (
                            <p className={`text-xs ${isDark ? "text-gray-500" : "text-gray-500"}`}>
                              Last contact: {farmer.lastContact}
                            </p>
                          )}
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleFarmerSelection(farmer.id)}
                            className="form-checkbox h-4 w-4 text-green-600"
                          />
                          {status.message && (
                            <span
                              className={`text-xs flex items-center gap-1 ${
                                status.status === "success"
                                  ? "text-green-600"
                                  : status.status === "error"
                                    ? "text-red-600"
                                    : "text-gray-500"
                              }`}
                            >
                              {status.status === "success" && <CheckCircle className="h-3 w-3" />}
                              {status.status === "error" && <XCircle className="h-3 w-3" />}
                              {status.status === "sending" && <Loader2 className="h-3 w-3 animate-spin" />}
                              {status.message}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Send Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button
                  onClick={handleSendBulkMessages}
                  disabled={isBulkSending || selectedFarmers.size === 0}
                  className="bg-green-600 hover:bg-green-700"
                >
                  {isBulkSending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Sending to {selectedFarmers.size} farmers...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Send to {selectedFarmers.size} Selected
                    </>
                  )}
                </Button>
                
                {lastSendDate && (
                  <span className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                    <Calendar className="h-4 w-4 inline mr-1" />
                    Last sent: {lastSendDate === new Date().toISOString().split("T")[0] ? "Today" : lastSendDate}
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
            <CardHeader>
              <CardTitle className={`${isDark ? "text-white" : "text-gray-900"}`}>
                Message History ({sentMessages.length} messages)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sentMessages.map(message => (
                  <div
                    key={message.id}
                    className={`p-4 border rounded-lg ${isDark ? "bg-gray-700 border-gray-600" : "bg-gray-50 border-gray-200"}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>
                            {message.farmerName}
                          </h3>
                          <Badge variant="outline" className="text-xs">
                            {message.messageType}
                          </Badge>
                          {getStatusIcon(message.status)}
                        </div>
                        <p className={`text-sm ${isDark ? "text-gray-300" : "text-gray-700"} mb-2`}>
                          {message.message}
                        </p>
                        <p className={`text-xs ${isDark ? "text-gray-500" : "text-gray-500"}`}>
                          <Clock className="h-3 w-3 inline mr-1" />
                          {message.timestamp}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`${isDark ? "text-gray-400 hover:text-white" : "text-gray-600"}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <Card className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white"}`}>
            <CardHeader>
              <CardTitle className={`flex items-center justify-between ${isDark ? "text-white" : "text-gray-900"}`}>
                Message Templates
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  <Plus className="h-4 w-4 mr-1" />
                  Add Template
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {messageTemplates.map(template => (
                  <div
                    key={template.id}
                    className={`p-4 border rounded-lg ${isDark ? "bg-gray-700 border-gray-600" : "bg-gray-50 border-gray-200"}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>
                        {template.name}
                      </h3>
                      <Badge variant="outline" className="text-xs">
                        {template.category}
                      </Badge>
                    </div>
                    <p className={`text-sm ${isDark ? "text-gray-300" : "text-gray-700"} mb-3`}>
                      {template.content}
                    </p>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedTemplate(template)
                          setCustomMessage(template.content)
                        }}
                        className={isDark ? "border-gray-600 text-gray-300 hover:bg-gray-600" : ""}
                      >
                        Use Template
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`${isDark ? "text-gray-400 hover:text-white" : "text-gray-600"}`}
                      >
                        <Edit3 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"
import { Satellite } from "lucide-react"

interface Location {
  name: string
  latitude: number
  longitude: number
  cropType: string
}

const mockLocations: Location[] = [
  { name: "Addis Ababa", latitude: 9.03, longitude: 38.74, cropType: "Mixed" },
  { name: "Bahir Dar", latitude: 11.59, longitude: 37.39, cropType: "Rice" },
  { name: "Adama", latitude: 8.55, longitude: 39.29, cropType: "Maize" },
  { name: "Hawassa", latitude: 7.0477, longitude: 38.4958, cropType: "Coffee" },
  { name: "Mekelle", latitude: 13.49, longitude: 39.47, cropType: "Teff" },
  { name: "Afar", latitude: 12.1056, longitude: 40.6347, cropType: "Cotton" },
]

export function StableFarmVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isAnimating, setIsAnimating] = useState(true)
  const animationRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const updateCanvasSize = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * window.devicePixelRatio
      canvas.height = rect.height * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    updateCanvasSize()
    window.addEventListener("resize", updateCanvasSize)

    // Ethiopia bounds (approximate)
    const ethiopiaBounds = {
      north: 14.8,
      south: 3.4,
      east: 48.0,
      west: 32.9,
    }

    // Convert lat/lng to canvas coordinates
    const latLngToCanvas = (lat: number, lng: number) => {
      const canvasRect = canvas.getBoundingClientRect()
      const x = ((lng - ethiopiaBounds.west) / (ethiopiaBounds.east - ethiopiaBounds.west)) * canvasRect.width
      const y = ((ethiopiaBounds.north - lat) / (ethiopiaBounds.north - ethiopiaBounds.south)) * canvasRect.height
      return { x, y }
    }

    let animationTime = 0

    const drawMap = () => {
      const canvasRect = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, canvasRect.width, canvasRect.height)

      // Draw background gradient
      const gradient = ctx.createLinearGradient(0, 0, canvasRect.width, canvasRect.height)
      gradient.addColorStop(0, "#f0f9ff")
      gradient.addColorStop(1, "#e0f2fe")
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvasRect.width, canvasRect.height)

      // Draw Ethiopia outline (simplified)
      ctx.strokeStyle = "#0ea5e9"
      ctx.lineWidth = 2
      ctx.setLineDash([5, 5])
      ctx.beginPath()
      ctx.roundRect(20, 20, canvasRect.width - 40, canvasRect.height - 40, 10)
      ctx.stroke()
      ctx.setLineDash([])

      // Draw locations
      mockLocations.forEach((location, index) => {
        const pos = latLngToCanvas(location.latitude, location.longitude)

        // Animate pulse effect
        const pulseScale = 1 + Math.sin(animationTime * 0.003 + index * 0.5) * 0.2

        // Draw location marker
        ctx.save()
        ctx.translate(pos.x, pos.y)
        ctx.scale(pulseScale, pulseScale)

        // Outer circle (pulse)
        ctx.beginPath()
        ctx.arc(0, 0, 12, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(34, 197, 94, ${0.3 + Math.sin(animationTime * 0.003 + index * 0.5) * 0.2})`
        ctx.fill()

        // Inner circle
        ctx.beginPath()
        ctx.arc(0, 0, 6, 0, Math.PI * 2)
        ctx.fillStyle = "#22c55e"
        ctx.fill()

        // White center dot
        ctx.beginPath()
        ctx.arc(0, 0, 2, 0, Math.PI * 2)
        ctx.fillStyle = "#ffffff"
        ctx.fill()

        ctx.restore()

        // Draw location label
        ctx.fillStyle = "#1f2937"
        ctx.font = "12px system-ui, -apple-system, sans-serif"
        ctx.textAlign = "center"
        ctx.fillText(location.name, pos.x, pos.y + 25)

        // Draw crop type
        ctx.fillStyle = "#6b7280"
        ctx.font = "10px system-ui, -apple-system, sans-serif"
        ctx.fillText(location.cropType, pos.x, pos.y + 38)
      })

      // Draw connecting lines between nearby locations
      ctx.strokeStyle = "rgba(34, 197, 94, 0.2)"
      ctx.lineWidth = 1
      for (let i = 0; i < mockLocations.length; i++) {
        for (let j = i + 1; j < mockLocations.length; j++) {
          const pos1 = latLngToCanvas(mockLocations[i].latitude, mockLocations[i].longitude)
          const pos2 = latLngToCanvas(mockLocations[j].latitude, mockLocations[j].longitude)
          const distance = Math.sqrt(Math.pow(pos2.x - pos1.x, 2) + Math.pow(pos2.y - pos1.y, 2))

          if (distance < 150) {
            // Only connect nearby locations
            ctx.beginPath()
            ctx.moveTo(pos1.x, pos1.y)
            ctx.lineTo(pos2.x, pos2.y)
            ctx.stroke()
          }
        }
      }

      animationTime += 16
    }

    const animate = () => {
      if (isAnimating) {
        drawMap()
        animationRef.current = requestAnimationFrame(animate)
      }
    }

    animate()

    return () => {
      window.removeEventListener("resize", updateCanvasSize)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isAnimating])

  return (
    <div className="relative">
      {/* Map Container */}
      <div className="relative w-64 h-48 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 shadow-lg overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full" style={{ width: "100%", height: "100%" }} />

        {/* Map Controls */}
        <div className="absolute top-2 right-2 flex flex-col gap-1">
          <button
            onClick={() => setIsAnimating(!isAnimating)}
            className="p-1.5 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-md shadow-sm hover:bg-white dark:hover:bg-gray-800 transition-colors"
            title={isAnimating ? "Pause animation" : "Resume animation"}
          >
            {isAnimating ? (
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            ) : (
              <div className="w-3 h-3 bg-gray-400 rounded-full" />
            )}
          </button>
        </div>

        {/* Map Legend */}
        <div className="absolute bottom-2 left-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg p-2 text-xs">
          <div className="flex items-center gap-1 mb-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-gray-700 dark:text-gray-300">Farm Locations</span>
          </div>
          <div className="text-gray-500 dark:text-gray-400 text-[10px]">{mockLocations.length} Active Farms</div>
        </div>

        {/* Title Overlay */}
        <div className="absolute top-2 left-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg p-2">
          <div className="flex items-center gap-1">
            <Satellite className="w-3 h-3 text-blue-500" />
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">Ethiopia Farm Network</span>
          </div>
        </div>
      </div>

      {/* Stats Below Map */}
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-2 border border-gray-200 dark:border-gray-600">
          <div className="text-lg font-bold text-green-600">{mockLocations.length}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Locations</div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg p-2 border border-gray-200 dark:border-gray-600">
          <div className="text-lg font-bold text-blue-600">24/7</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Monitoring</div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg p-2 border border-gray-200 dark:border-gray-600">
          <div className="text-lg font-bold text-purple-600">AI</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Powered</div>
        </div>
      </div>
    </div>
  )
}

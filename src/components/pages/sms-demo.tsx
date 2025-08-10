"use client"

import { useState } from "react"
import { Button } from "../ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"
import { Loader2, MessageSquare, CheckCircle2, AlertCircle, Smartphone } from "lucide-react"

export function SendRecommendationDialog() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [sendStatus, setSendStatus] = useState<"idle" | "success" | "error">("idle")
  const [mockMessage, setMockMessage] = useState("")

  const sendMockSMS = async () => {
    setIsSending(true)
    setSendStatus("idle")
    setMockMessage("")
    
    try {
      // Generate mock recommendation message
      const today = new Date()
      const formattedDate = today.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric'
      })
      
      const mockAdvice = `🌱 Irrigation Alert 🌱\n\nDate: ${formattedDate}\nRecommended: 5mm watering\nSoil moisture: 24%\n\nBest time: 6-8 AM\n\nReply STOP to unsubscribe`
      
      setMockMessage(mockAdvice)
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      setSendStatus("success")
    } catch (error) {
      console.error("Error sending recommendation:", error)
      setSendStatus("error")
    } finally {
      setIsSending(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          size="sm" 
          variant="outline" 
          className="h-8 gap-1 border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700"
        >
          <MessageSquare className="h-4 w-4" />
          SMS Demo
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md rounded-lg">
        <DialogHeader>
          <DialogTitle className="text-green-600">Farmer SMS Notification</DialogTitle>
          <DialogDescription>
            Prototype showing irrigation advice sent to farmers
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Mock SMS Preview */}
          <div className="border-2 border-gray-200 rounded-xl p-0 overflow-hidden">
            <div className="bg-green-600 p-3 text-white flex items-center gap-2">
              <Smartphone className="h-5 w-5" />
              <div>
                <p className="font-medium">Agricultural Advisory</p>
                <p className="text-xs opacity-80">+251 94 123 4567</p>
              </div>
            </div>
            <div className="bg-gray-50 p-4 min-h-[150px]">
              {mockMessage ? (
                <pre className="whitespace-pre-wrap font-sans">{mockMessage}</pre>
              ) : (
                <div className="text-center text-gray-400 py-8">
                  <p>Message will appear here</p>
                  <p className="text-xs mt-1">Click "Send Mock SMS" to simulate</p>
                </div>
              )}
            </div>
          </div>

          {/* Status display */}
          {sendStatus === "success" && (
            <div className="flex items-center gap-2 text-green-600 text-sm bg-green-50 p-2 rounded">
              <CheckCircle2 className="h-4 w-4" />
              <span>Mock SMS sent successfully (demo simulation)</span>
            </div>
          )}
          {sendStatus === "error" && (
            <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-2 rounded">
              <AlertCircle className="h-4 w-4" />
              <span>Error sending message</span>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <Button 
            variant="outline" 
            onClick={() => {
              setIsOpen(false)
              setSendStatus("idle")
              setMockMessage("")
            }}
          >
            Close
          </Button>
          <Button 
            onClick={sendMockSMS} 
            disabled={isSending}
            className="bg-green-600 hover:bg-green-700 gap-1"
          >
            {isSending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <MessageSquare className="h-4 w-4" />
                Send Mock SMS
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
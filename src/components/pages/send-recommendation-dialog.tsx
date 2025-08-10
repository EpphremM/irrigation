"use client"

import { useState, useActionState } from "react"
import { Button } from "../ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"
import { Loader2, MessageSquare, CheckCircle2, AlertCircle } from "lucide-react"
import type { Farmer, IrrigationRecommendation } from "../../types/irrigation"
import { sendSmsRecommendation } from "../../lib/send-sms"

interface SendRecommendationDialogProps {
  farmer: Farmer
  irrigationData: IrrigationRecommendation[]
}

export function SendRecommendationDialog({ farmer, irrigationData }: SendRecommendationDialogProps) {
  const [isOpen, setIsOpen] = useState(false)

  // Use useActionState for server action integration
  const [state, formAction, isPending] = useActionState(


    async (prevState: any, formData: FormData) => {
        
      const today = new Date().toISOString().split("T")[0]
          console.log("All recommendations:", irrigationData)
console.log("Looking for date:", today)
  const todayRecommendation = irrigationData.find(rec => {
  const recDate = new Date(rec.date).toISOString().split('T')[0]
  return recDate === today
})
let message;
      if (!todayRecommendation) {
  // Try to get the first available recommendation instead
  const fallbackRecommendation = irrigationData[0]
  if (!fallbackRecommendation) {
    throw new Error("No irrigation recommendations available in the system")
  }
  // Use the fallback recommendation with a note
  message = `No specific recommendation for today. General advice: ${fallbackRecommendation.recommendation}`
} else {
  message = formatMessage(farmer, todayRecommendation)
}

       message = formatMessage(farmer, todayRecommendation)
      const result = await sendSmsRecommendation(farmer.phoneNumber, message)

      if (result.success) {
        setTimeout(() => setIsOpen(false), 2000) 
      }
      return result
    },
    { success: true, error: null },
  ) // Initial state

  const formatMessage = (farmer: Farmer, recommendation: IrrigationRecommendation): string => {
    const farmerName = farmer.name.split(" ")[0]
    const cropType = recommendation.cropType
    if (recommendation.recommendation.includes("no irrigation")) {
      return `Dear ${farmerName}, no irrigation needed today for your ${cropType} crops. ${recommendation.recommendation}`
    }
    return `Dear ${farmerName}, today's irrigation advice for your ${cropType} crops: ${recommendation.recommendation}. Soil moisture: ${(recommendation.soilMoisture * 100).toFixed(1)}%`
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline" className="h-8 bg-transparent">
          <MessageSquare className="h-3 w-3 mr-1" />
          Send Advice
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Send Irrigation Advice</DialogTitle>
          <DialogDescription>
            Send today's recommendation to {farmer.name} ({farmer.phoneNumber})
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {/* Status display */}
          {state?.success && !isPending && (
            <div className="flex items-center gap-2 text-green-600 text-sm">
              <CheckCircle2 className="h-4 w-4" />
              <span>Recommendation sent successfully!</span>
            </div>
          )}
          {state?.error && !isPending && (
            <div className="flex items-center gap-2 text-red-600 text-sm">
              <AlertCircle className="h-4 w-4" />
              <span>Error sending recommendation: {state.error}</span>
            </div>
          )}
          {isPending && (
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </div>
          )}
        </div>
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => {
              setIsOpen(false)
              // Reset status when dialog is closed
              // Note: useActionState doesn't have a direct reset,
              // but closing the dialog and re-opening will reset the state.
            }}
            disabled={isPending}
          >
            Cancel
          </Button>
          <Button
            // Use the formAction directly on the button for useActionState
            onClick={() => formAction(new FormData())} // Pass an empty FormData as a placeholder
            disabled={
              isPending ||
              irrigationData.length === 0 ||
              !irrigationData.find((rec) => rec.date === new Date().toISOString().split("T")[0])
            }
            className="bg-green-600 hover:bg-green-700"
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Sending...
              </>
            ) : (
              "Send Today's Advice"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

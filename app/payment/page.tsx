"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Wallet } from "lucide-react"
import { useAuth } from "@/components/auth-provider"

export default function PaymentPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, updateUser } = useAuth()
  const plan = searchParams.get("plan") || "premium"

  const [isProcessing, setIsProcessing] = useState(false)

  const planDetails = {
    basic: { name: "Basic", price: 2500, features: 5 },
    premium: { name: "Premium", price: 5000, features: 9 },
    enterprise: { name: "Enterprise", price: 12000, features: 10 },
  }

  const selectedPlan = planDetails[plan as keyof typeof planDetails] || planDetails.premium

  useEffect(() => {
    // Load Paystack script
    const script = document.createElement("script")
    script.src = "https://js.paystack.co/v1/inline.js"
    script.async = true
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  const handlePaystackPayment = () => {
    setIsProcessing(true)

    // @ts-ignore - Paystack is loaded via script
    const handler = window.PaystackPop.setup({
      key: "pk_test_xxxxxxxxxxxx", // Replace with your Paystack public key
      email: user?.email || "user@example.com",
      amount: selectedPlan.price * 100, // Amount in kobo
      currency: "NGN",
      ref: `${Math.floor(Math.random() * 1000000000 + 1)}`,
      metadata: {
        custom_fields: [
          {
            display_name: "Plan",
            variable_name: "plan",
            value: selectedPlan.name,
          },
        ],
      },
      callback: (response: any) => {
        console.log("[v0] Payment successful:", response.reference)
        // Update user plan
        if (user) {
          updateUser({ ...user, plan: plan as any })
        }
        router.push("/dashboard?payment=success")
      },
      onClose: () => {
        console.log("[v0] Payment window closed")
        setIsProcessing(false)
      },
    })

    handler.openIframe()
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Wallet className="w-7 h-7 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl">Complete Your Purchase</CardTitle>
          <CardDescription>Subscribe to {selectedPlan.name} Plan</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-muted p-6 rounded-lg text-center">
            <p className="text-sm text-muted-foreground mb-2">Monthly Subscription</p>
            <p className="text-4xl font-bold">₦{selectedPlan.price.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground mt-2">/month</p>
          </div>

          <div className="space-y-3">
            <p className="font-semibold text-sm">What's included:</p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>All {selectedPlan.name} features</span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>14-day free trial</span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Cancel anytime</span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Secure payment via Paystack</span>
              </li>
            </ul>
          </div>

          <Button onClick={handlePaystackPayment} className="w-full" disabled={isProcessing}>
            {isProcessing ? "Processing..." : `Pay ₦${selectedPlan.price.toLocaleString()}`}
          </Button>

          <div className="text-center text-xs text-muted-foreground">
            <p>Powered by Paystack</p>
            <p className="mt-1">Your payment information is secure and encrypted. We never store your card details.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

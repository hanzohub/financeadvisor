"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, TrendingUp, TrendingDown } from "lucide-react"
import { mockInvestments, formatCurrency, type Investment } from "@/lib/mock-data"

export default function InvestmentsPage() {
  const [investments, setInvestments] = useState<Investment[]>(mockInvestments)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newInvestment, setNewInvestment] = useState({
    name: "",
    type: "",
    quantity: "",
    purchasePrice: "",
    currentPrice: "",
  })

  const handleAddInvestment = () => {
    const investment: Investment = {
      id: Math.random().toString(36).substr(2, 9),
      name: newInvestment.name,
      type: newInvestment.type,
      quantity: Number(newInvestment.quantity),
      purchasePrice: Number(newInvestment.purchasePrice),
      currentPrice: Number(newInvestment.currentPrice),
      totalValue: Number(newInvestment.quantity) * Number(newInvestment.currentPrice),
    }

    setInvestments([...investments, investment])
    setIsAddDialogOpen(false)
    setNewInvestment({ name: "", type: "", quantity: "", purchasePrice: "", currentPrice: "" })
  }

  const totalValue = investments.reduce((sum, inv) => sum + inv.totalValue * 400, 0) // Convert to NGN
  const totalCost = investments.reduce((sum, inv) => sum + inv.purchasePrice * inv.quantity * 400, 0)
  const totalGainLoss = totalValue - totalCost
  const totalReturnPercentage = ((totalGainLoss / totalCost) * 100).toFixed(2)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Investment Portfolio</h1>
          <p className="text-muted-foreground">Track your stocks, crypto, and other investments</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Add Investment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add Investment</DialogTitle>
              <DialogDescription>Record a new investment in your portfolio</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="investmentName">Investment Name</Label>
                <Input
                  id="investmentName"
                  placeholder="E.g., AAPL, Bitcoin"
                  value={newInvestment.name}
                  onChange={(e) => setNewInvestment({ ...newInvestment, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Input
                  id="type"
                  placeholder="E.g., Stock, Crypto, REIT"
                  value={newInvestment.type}
                  onChange={(e) => setNewInvestment({ ...newInvestment, type: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  placeholder="10"
                  value={newInvestment.quantity}
                  onChange={(e) => setNewInvestment({ ...newInvestment, quantity: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="purchasePrice">Purchase Price ($)</Label>
                  <Input
                    id="purchasePrice"
                    type="number"
                    placeholder="150"
                    value={newInvestment.purchasePrice}
                    onChange={(e) => setNewInvestment({ ...newInvestment, purchasePrice: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currentPrice">Current Price ($)</Label>
                  <Input
                    id="currentPrice"
                    type="number"
                    placeholder="185"
                    value={newInvestment.currentPrice}
                    onChange={(e) => setNewInvestment({ ...newInvestment, currentPrice: e.target.value })}
                  />
                </div>
              </div>
              <Button onClick={handleAddInvestment} className="w-full">
                Add Investment
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Portfolio Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalValue)}</div>
            <p className="text-xs text-muted-foreground mt-1">Current portfolio value</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Cost</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalCost)}</div>
            <p className="text-xs text-muted-foreground mt-1">Initial investment</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Gain/Loss</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalGainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
              {totalGainLoss >= 0 ? "+" : ""}
              {formatCurrency(totalGainLoss)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Total returns</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Return %</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalGainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
              {totalGainLoss >= 0 ? "+" : ""}
              {totalReturnPercentage}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">Overall return</p>
          </CardContent>
        </Card>
      </div>

      {/* Investments List */}
      <Card>
        <CardHeader>
          <CardTitle>Portfolio Holdings</CardTitle>
          <CardDescription>All your investment assets in one place</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {investments.map((investment) => {
              const costBasis = investment.purchasePrice * investment.quantity * 400
              const currentValue = investment.totalValue * 400
              const gainLoss = currentValue - costBasis
              const returnPercentage = ((gainLoss / costBasis) * 100).toFixed(2)

              return (
                <div
                  key={investment.id}
                  className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        gainLoss >= 0 ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                      }`}
                    >
                      {gainLoss >= 0 ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
                    </div>
                    <div>
                      <p className="font-medium">{investment.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {investment.type} • {investment.quantity} units
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-lg">{formatCurrency(currentValue)}</p>
                    <p className={`text-sm ${gainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                      {gainLoss >= 0 ? "+" : ""}
                      {formatCurrency(gainLoss)} ({gainLoss >= 0 ? "+" : ""}
                      {returnPercentage}%)
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

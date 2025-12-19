"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, AlertCircle, CheckCircle2, TrendingUp } from "lucide-react"
import { mockBudgets, formatCurrency, type Budget } from "@/lib/mock-data"
import { Progress } from "@/components/ui/progress"

const categories = [
  "Food & Dining",
  "Transportation",
  "Bills & Utilities",
  "Entertainment",
  "Health & Fitness",
  "Shopping",
  "Education",
  "Savings",
  "Other",
]

export default function BudgetsPage() {
  const [budgets, setBudgets] = useState<Budget[]>(mockBudgets)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newBudget, setNewBudget] = useState({
    category: "",
    limit: "",
    period: "monthly" as "monthly" | "weekly" | "yearly",
  })

  const handleAddBudget = () => {
    const budget: Budget = {
      category: newBudget.category,
      limit: Number(newBudget.limit),
      spent: 0,
      period: newBudget.period,
    }

    setBudgets([...budgets, budget])
    setIsAddDialogOpen(false)
    setNewBudget({ category: "", limit: "", period: "monthly" })
  }

  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0)
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0)
  const remainingBudget = totalBudget - totalSpent

  const getBudgetStatus = (spent: number, limit: number) => {
    const percentage = (spent / limit) * 100
    if (percentage >= 100) return { status: "exceeded", color: "text-red-600", bg: "bg-red-100" }
    if (percentage >= 90) return { status: "warning", color: "text-yellow-600", bg: "bg-yellow-100" }
    return { status: "good", color: "text-green-600", bg: "bg-green-100" }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Budgets</h1>
          <p className="text-muted-foreground">Set spending limits and track your progress</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Create Budget
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Budget</DialogTitle>
              <DialogDescription>Set a spending limit for a specific category</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={newBudget.category}
                  onValueChange={(value) => setNewBudget({ ...newBudget, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="limit">Budget Limit (₦)</Label>
                <Input
                  id="limit"
                  type="number"
                  placeholder="50000"
                  value={newBudget.limit}
                  onChange={(e) => setNewBudget({ ...newBudget, limit: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="period">Period</Label>
                <Select
                  value={newBudget.period}
                  onValueChange={(value: "monthly" | "weekly" | "yearly") =>
                    setNewBudget({ ...newBudget, period: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAddBudget} className="w-full">
                Create Budget
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Budget Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Budget</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalBudget)}</div>
            <p className="text-xs text-muted-foreground mt-1">Monthly allocation</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Spent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{formatCurrency(totalSpent)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {Math.round((totalSpent / totalBudget) * 100)}% of budget
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Remaining</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{formatCurrency(remainingBudget)}</div>
            <p className="text-xs text-muted-foreground mt-1">Available to spend</p>
          </CardContent>
        </Card>
      </div>

      {/* Overall Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Overall Budget Progress</CardTitle>
          <CardDescription>Your total spending across all categories</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Total Progress</span>
              <span className="text-muted-foreground">
                {formatCurrency(totalSpent)} / {formatCurrency(totalBudget)}
              </span>
            </div>
            <Progress value={(totalSpent / totalBudget) * 100} className="h-3" />
            <p className="text-xs text-muted-foreground">
              {Math.round((totalSpent / totalBudget) * 100)}% of total budget used
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Budget Categories */}
      <div className="grid gap-4 md:grid-cols-2">
        {budgets.map((budget, index) => {
          const percentage = (budget.spent / budget.limit) * 100
          const status = getBudgetStatus(budget.spent, budget.limit)

          return (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{budget.category}</CardTitle>
                  <div className={`p-2 rounded-lg ${status.bg}`}>
                    {status.status === "good" ? (
                      <CheckCircle2 className={`w-5 h-5 ${status.color}`} />
                    ) : status.status === "warning" ? (
                      <AlertCircle className={`w-5 h-5 ${status.color}`} />
                    ) : (
                      <TrendingUp className={`w-5 h-5 ${status.color}`} />
                    )}
                  </div>
                </div>
                <CardDescription className="capitalize">{budget.period} budget</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">Spent</span>
                    <span className={`font-semibold ${status.color}`}>{formatCurrency(budget.spent)}</span>
                  </div>
                  <Progress
                    value={Math.min(percentage, 100)}
                    className={`h-2 ${
                      percentage >= 100 ? "[&>div]:bg-red-500" : percentage >= 90 ? "[&>div]:bg-yellow-500" : ""
                    }`}
                  />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{Math.round(percentage)}% used</span>
                    <span>Limit: {formatCurrency(budget.limit)}</span>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Remaining</span>
                    <span
                      className={`text-lg font-bold ${budget.limit - budget.spent > 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      {formatCurrency(Math.max(budget.limit - budget.spent, 0))}
                    </span>
                  </div>
                  {percentage >= 90 && percentage < 100 && (
                    <p className="text-xs text-yellow-600 mt-2">You're close to your budget limit!</p>
                  )}
                  {percentage >= 100 && (
                    <p className="text-xs text-red-600 mt-2">Budget exceeded! Consider adjusting spending.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Tips Card */}
      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg">Budget Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              <span>Set realistic budgets based on your past spending patterns</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              <span>Review and adjust your budgets monthly to stay on track</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              <span>Enable alerts to get notified when you reach 80% of your budget</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              <span>Use the 50/30/20 rule: 50% needs, 30% wants, 20% savings</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

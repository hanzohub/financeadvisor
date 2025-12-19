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
import { Plus, CreditCard, Calendar, Percent } from "lucide-react"
import { mockDebts, formatCurrency, type Debt } from "@/lib/mock-data"
import { Progress } from "@/components/ui/progress"

export default function DebtsPage() {
  const [debts, setDebts] = useState<Debt[]>(mockDebts)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newDebt, setNewDebt] = useState({
    name: "",
    type: "",
    totalAmount: "",
    remainingAmount: "",
    interestRate: "",
    monthlyPayment: "",
    payoffDate: "",
  })

  const handleAddDebt = () => {
    const debt: Debt = {
      id: Math.random().toString(36).substr(2, 9),
      name: newDebt.name,
      type: newDebt.type,
      totalAmount: Number(newDebt.totalAmount),
      remainingAmount: Number(newDebt.remainingAmount),
      interestRate: Number(newDebt.interestRate),
      monthlyPayment: Number(newDebt.monthlyPayment),
      payoffDate: newDebt.payoffDate,
    }

    setDebts([...debts, debt])
    setIsAddDialogOpen(false)
    setNewDebt({
      name: "",
      type: "",
      totalAmount: "",
      remainingAmount: "",
      interestRate: "",
      monthlyPayment: "",
      payoffDate: "",
    })
  }

  const totalDebt = debts.reduce((sum, d) => sum + d.remainingAmount, 0)
  const totalOriginal = debts.reduce((sum, d) => sum + d.totalAmount, 0)
  const totalPaid = totalOriginal - totalDebt
  const monthlyPayments = debts.reduce((sum, d) => sum + d.monthlyPayment, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Debt Management</h1>
          <p className="text-muted-foreground">Track loans, credit cards, and payment progress</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Add Debt
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add Debt</DialogTitle>
              <DialogDescription>Record a loan or credit card debt to track</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="debtName">Debt Name</Label>
                <Input
                  id="debtName"
                  placeholder="E.g., Student Loan"
                  value={newDebt.name}
                  onChange={(e) => setNewDebt({ ...newDebt, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="debtType">Type</Label>
                <Input
                  id="debtType"
                  placeholder="E.g., Education, Credit Card, Mortgage"
                  value={newDebt.type}
                  onChange={(e) => setNewDebt({ ...newDebt, type: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="totalAmount">Original Amount (₦)</Label>
                  <Input
                    id="totalAmount"
                    type="number"
                    placeholder="2000000"
                    value={newDebt.totalAmount}
                    onChange={(e) => setNewDebt({ ...newDebt, totalAmount: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="remainingAmount">Remaining (₦)</Label>
                  <Input
                    id="remainingAmount"
                    type="number"
                    placeholder="1450000"
                    value={newDebt.remainingAmount}
                    onChange={(e) => setNewDebt({ ...newDebt, remainingAmount: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="interestRate">Interest Rate (%)</Label>
                  <Input
                    id="interestRate"
                    type="number"
                    placeholder="5.5"
                    value={newDebt.interestRate}
                    onChange={(e) => setNewDebt({ ...newDebt, interestRate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="monthlyPayment">Monthly Payment (₦)</Label>
                  <Input
                    id="monthlyPayment"
                    type="number"
                    placeholder="35000"
                    value={newDebt.monthlyPayment}
                    onChange={(e) => setNewDebt({ ...newDebt, monthlyPayment: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="payoffDate">Payoff Date</Label>
                <Input
                  id="payoffDate"
                  type="date"
                  value={newDebt.payoffDate}
                  onChange={(e) => setNewDebt({ ...newDebt, payoffDate: e.target.value })}
                />
              </div>
              <Button onClick={handleAddDebt} className="w-full">
                Add Debt
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Debt Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Debt</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{formatCurrency(totalDebt)}</div>
            <p className="text-xs text-muted-foreground mt-1">Outstanding balance</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{formatCurrency(totalPaid)}</div>
            <p className="text-xs text-muted-foreground mt-1">Amount paid off</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(monthlyPayments)}</div>
            <p className="text-xs text-muted-foreground mt-1">Total monthly obligation</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Debt Accounts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{debts.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Active debt accounts</p>
          </CardContent>
        </Card>
      </div>

      {/* Debts List */}
      <div className="grid gap-4 md:grid-cols-2">
        {debts.map((debt) => {
          const paidPercentage = ((debt.totalAmount - debt.remainingAmount) / debt.totalAmount) * 100
          const monthsRemaining = Math.ceil(
            (new Date(debt.payoffDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24 * 30),
          )

          return (
            <Card key={debt.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{debt.name}</CardTitle>
                    <CardDescription>{debt.type}</CardDescription>
                  </div>
                  <div className="p-2 rounded-lg bg-red-100">
                    <CreditCard className="w-5 h-5 text-red-600" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">Paid Off</span>
                    <span className="text-muted-foreground">{Math.round(paidPercentage)}%</span>
                  </div>
                  <Progress value={paidPercentage} className="h-2" />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{formatCurrency(debt.totalAmount - debt.remainingAmount)} paid</span>
                    <span>Total: {formatCurrency(debt.totalAmount)}</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                  <div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <CreditCard className="w-3 h-3" />
                      Remaining
                    </p>
                    <p className="text-sm font-bold text-red-600">{formatCurrency(debt.remainingAmount)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Percent className="w-3 h-3" />
                      Interest
                    </p>
                    <p className="text-sm font-bold">{debt.interestRate}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Months Left
                    </p>
                    <p className="text-sm font-bold">{monthsRemaining > 0 ? monthsRemaining : "Overdue"}</p>
                  </div>
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Monthly Payment</span>
                    <span className="text-lg font-bold">{formatCurrency(debt.monthlyPayment)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

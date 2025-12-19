"use client"

import { Button } from "@/components/ui/button"
import { Wallet, Bell, Settings, LogOut } from "lucide-react"
import { useAuth } from "./auth-provider"
import Link from "next/link"

export function DashboardHeader() {
  const { profile, logout } = useAuth()

  return (
    <header className="border-b bg-card sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Wallet className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-bold text-lg">FinanceTracker</h1>
            <p className="text-xs text-muted-foreground capitalize">{profile?.plan || "basic"} Plan</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Bell className="w-5 h-5" />
          </Button>
          <Link href="/dashboard/settings">
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
          </Link>
          <Button variant="ghost" size="icon" onClick={logout}>
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}

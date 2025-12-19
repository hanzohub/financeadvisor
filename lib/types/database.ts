export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          plan: "basic" | "premium" | "enterprise"
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          plan?: "basic" | "premium" | "enterprise"
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          plan?: "basic" | "premium" | "enterprise"
          created_at?: string
          updated_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          user_id: string
          name: string
          type: "income" | "expense"
          color: string
          icon: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          type: "income" | "expense"
          color?: string
          icon?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          type?: "income" | "expense"
          color?: string
          icon?: string | null
          created_at?: string
        }
      }
      transactions: {
        Row: {
          id: string
          user_id: string
          amount: number
          type: "income" | "expense"
          category_id: string | null
          category_name: string | null
          merchant: string | null
          description: string | null
          date: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          amount: number
          type: "income" | "expense"
          category_id?: string | null
          category_name?: string | null
          merchant?: string | null
          description?: string | null
          date?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          amount?: number
          type?: "income" | "expense"
          category_id?: string | null
          category_name?: string | null
          merchant?: string | null
          description?: string | null
          date?: string
          created_at?: string
          updated_at?: string
        }
      }
      budgets: {
        Row: {
          id: string
          user_id: string
          category_id: string | null
          category_name: string
          amount: number
          period: "weekly" | "monthly" | "yearly"
          start_date: string
          end_date: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          category_id?: string | null
          category_name: string
          amount: number
          period?: "weekly" | "monthly" | "yearly"
          start_date: string
          end_date: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          category_id?: string | null
          category_name?: string
          amount?: number
          period?: "weekly" | "monthly" | "yearly"
          start_date?: string
          end_date?: string
          created_at?: string
          updated_at?: string
        }
      }
      goals: {
        Row: {
          id: string
          user_id: string
          name: string
          target_amount: number
          current_amount: number
          deadline: string | null
          status: "active" | "completed" | "cancelled"
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          target_amount: number
          current_amount?: number
          deadline?: string | null
          status?: "active" | "completed" | "cancelled"
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          target_amount?: number
          current_amount?: number
          deadline?: string | null
          status?: "active" | "completed" | "cancelled"
          created_at?: string
          updated_at?: string
        }
      }
      investments: {
        Row: {
          id: string
          user_id: string
          name: string
          type: "stocks" | "bonds" | "crypto" | "real_estate" | "other"
          quantity: number
          purchase_price: number
          current_price: number
          purchase_date: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          type: "stocks" | "bonds" | "crypto" | "real_estate" | "other"
          quantity: number
          purchase_price: number
          current_price: number
          purchase_date: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          type?: "stocks" | "bonds" | "crypto" | "real_estate" | "other"
          quantity?: number
          purchase_price?: number
          current_price?: number
          purchase_date?: string
          created_at?: string
          updated_at?: string
        }
      }
      debts: {
        Row: {
          id: string
          user_id: string
          name: string
          type: "credit_card" | "loan" | "mortgage" | "student_loan" | "other"
          total_amount: number
          remaining_amount: number
          interest_rate: number | null
          monthly_payment: number | null
          due_date: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          type: "credit_card" | "loan" | "mortgage" | "student_loan" | "other"
          total_amount: number
          remaining_amount: number
          interest_rate?: number | null
          monthly_payment?: number | null
          due_date?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          type?: "credit_card" | "loan" | "mortgage" | "student_loan" | "other"
          total_amount?: number
          remaining_amount?: number
          interest_rate?: number | null
          monthly_payment?: number | null
          due_date?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      bank_accounts: {
        Row: {
          id: string
          user_id: string
          bank_name: string
          account_type: "checking" | "savings" | "credit_card"
          account_number: string
          balance: number
          connected: boolean
          last_synced: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          bank_name: string
          account_type: "checking" | "savings" | "credit_card"
          account_number: string
          balance?: number
          connected?: boolean
          last_synced?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          bank_name?: string
          account_type?: "checking" | "savings" | "credit_card"
          account_number?: string
          balance?: number
          connected?: boolean
          last_synced?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          title: string
          message: string
          type: "bill_reminder" | "budget_alert" | "goal_milestone" | "unusual_activity"
          read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          message: string
          type: "bill_reminder" | "budget_alert" | "goal_milestone" | "unusual_activity"
          read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          message?: string
          type?: "bill_reminder" | "budget_alert" | "goal_milestone" | "unusual_activity"
          read?: boolean
          created_at?: string
        }
      }
    }
  }
}

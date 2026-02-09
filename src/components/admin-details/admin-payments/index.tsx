"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { mockAdminPayments } from "@/lib/mock-data"
import { PageHeader } from "@/components/ui/welcome-card"
import PaymentStats from "./payment-stats"
import PaymentSearch from "./payment-search"
import PaymentTransactions from "./payment-transaction"

export default function AdminPayments() {
    const totalRevenue = mockAdminPayments?.reduce((sum, p) => sum + p.amount, 0)
    const completedPayments = mockAdminPayments?.filter((p) => p?.status === "completed")
    const pendingPayments = mockAdminPayments?.filter((p) => p?.status === "pending")

    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto px-4 py-8">
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <PageHeader
                            title="Payment Management"
                            description="View and manage all transactions" />
                        <Button>
                            <Download className="w-4 h-4 mr-2" />
                            Export
                        </Button>
                    </div>
                    {/* Stats Grid */}
                    <PaymentStats
                        totalRevenue={totalRevenue}
                        completedCount={completedPayments?.length}
                        pendingCount={pendingPayments?.length}
                    />

                    {/* Search and Filter */}
                    <PaymentSearch />

                    {/* Transactions List */}
                    <PaymentTransactions payments={mockAdminPayments} />
                </div>
            </div>
        </div>
    )
}

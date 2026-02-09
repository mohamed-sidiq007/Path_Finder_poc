"use client"

import { Button } from "@/components/ui/button"
import {  Download } from "lucide-react"
import { mockEducatorEarnings } from "@/lib/mock-data"
import { PageHeader } from "@/components/ui/welcome-card"
import { EarningsOverview } from "./earnings-overview"
import { EarningsHistory } from "./earning-history"
import { PayoutInformation } from "./eraning-payout"

export default function EducatorEarnings() {
    const totalEarnings = mockEducatorEarnings.reduce((sum, e) => sum + e?.amount, 0)
    const paidEarnings = mockEducatorEarnings.filter((e) => e.status === "paid").reduce((sum, e) => sum + e?.amount, 0)
    const pendingEarnings = mockEducatorEarnings
        .filter((e) => e?.status === "pending")
        .reduce((sum, e) => sum + e?.amount, 0)

    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto px-4 py-8">
                <div className="space-y-6">
                    <div className="flex items-center justify-between">

                        <PageHeader
                            title="Earnings Dashboard"
                            description="Track your earnings and payouts" />

                        <Button>
                            <Download className="w-4 h-4 mr-2" />
                            Export Report
                        </Button>
                    </div>

                    {/* Earnings Overview */}
                    <EarningsOverview
                        totalEarnings={totalEarnings}
                        paidEarnings={paidEarnings}
                        pendingEarnings={pendingEarnings}
                        paidCount={mockEducatorEarnings.filter(e => e?.status === "paid").length}
                        pendingCount={mockEducatorEarnings.filter(e => e?.status === "pending").length}
                    />

                    {/* Earnings History */}

                    <EarningsHistory earnings={mockEducatorEarnings} />

                    {/* Payout Information */}
                    <PayoutInformation pendingEarnings={pendingEarnings} />

                </div>
            </div>
        </div>
    )
}

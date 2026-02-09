"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import CardHeaderComponent from "@/components/ui/header-card"

// Only allow badge variants that Badge supports
export type BadgeVariant = "default" | "secondary" | "destructive" | "outline"

export type TokenPackage = {
  tokens: number
  price: number
  label?: string // e.g., "Most Popular", "Best Value"
  discountText?: string // e.g., "Save $5 (5% off)"
  badgeVariant?: BadgeVariant // Badge variant type
  highlightBorder?: boolean // if true, show border-primary
}

type Props = {
  packages: TokenPackage[]
}

export function WalletTokenPackages({ packages }: Props) {
  return (
    <Card>
      <CardHeaderComponent
        title="Buy Token Packages"
        description="Choose a package that fits your needs"
      />

      <CardContent>
        <div className="grid gap-4 md:grid-cols-3">
          {packages.map((pkg, idx) => (
            <Card
              key={idx}
              className={`border-2 ${pkg.highlightBorder ? "border-primary" : ""}`}
            >
              <CardContent className="p-6 text-center space-y-4">
                {pkg.label && (
                  <Badge
                    variant={pkg.badgeVariant ?? "default"}
                    className="mb-2"
                  >
                    {pkg.label}
                  </Badge>
                )}
                <div>
                  <p className="text-3xl font-bold">{pkg.tokens}</p>
                  <p className="text-sm text-muted-foreground">tokens</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">${pkg.price}</p>
                  {pkg.discountText && (
                    <p className="text-xs text-green-500">{pkg.discountText}</p>
                  )}
                </div>
                <Button className="w-full">Purchase</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

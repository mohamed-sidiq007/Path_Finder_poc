"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { useSelector } from "react-redux"
import type { RootState } from "@/store/store"
import HomeNavbar from "../../components/homepage-components/home-navbar"
import HeroSection from "../../components/homepage-components/hero-section"
import FeaturesSection from "../../components/homepage-components/home-features"
import WorkingSection from "../../components/homepage-components/home-working"
import RoleFeaturesSection from "../../components/homepage-components/home-role"
import TestimonialsSection from "../../components/homepage-components/home-testimonals"
import PriceSection from "../../components/homepage-components/home-price"
import CTASection from "../../components/homepage-components/home-cta"
import FooterSection from "../../components/homepage-components/home-footer"

export default function HomePage() {
  const router = useRouter()

  const user = useSelector((state: RootState) => state.auth.user)

  useEffect(() => {
    if (!user) return

    switch (user.role) {
      case "student":
        router.replace("/student/dashboard")
        break
      case "educator":
        router.replace("/educator/dashboard")
        break
      case "admin":
        router.replace("/admin/dashboard")
        break
    }
  }, [user, router])

  // Optional loading UI while redirecting
  if (user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}

      <HomeNavbar/>

      {/* Hero Section */}
      <HeroSection/>

      {/* Features Overview */}
      <FeaturesSection/>

      {/* How It Works */}
     <WorkingSection/>

      {/* Role-Based Features */}
     <RoleFeaturesSection/>

      {/* Testimonials */}
      <TestimonialsSection/>

      {/* Pricing */}
      <PriceSection/>

      {/* CTA Section */}
     <CTASection/>

      {/* Footer */}
      <FooterSection/>
    </div>
  )
}

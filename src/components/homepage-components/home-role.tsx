import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GraduationCap, Users, Shield, CheckCircle } from "lucide-react"

export default function RoleFeaturesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Built for Everyone
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tailored experiences for students, educators, and administrators
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Students */}
          <Card className="p-8 space-y-6">
            <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
              <GraduationCap className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold">For Students</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span>Search and compare colleges</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span>Track all applications in one place</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span>Get essay feedback from experts</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span>Access test prep materials</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span>Calculate financial aid options</span>
              </li>
            </ul>
            <Button className="w-full" asChild>
              <Link href="/signup">Start as Student</Link>
            </Button>
          </Card>

          {/* Educators */}
          <Card className="p-8 space-y-6 border-primary">
            <div className="w-16 h-16 rounded-lg bg-secondary/10 flex items-center justify-center">
              <Users className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-2xl font-semibold">For Educators</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-secondary mt-0.5 shrink-0" />
                <span>Manage your availability and bookings</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-secondary mt-0.5 shrink-0" />
                <span>Conduct video sessions with students</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-secondary mt-0.5 shrink-0" />
                <span>Share resources and materials</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-secondary mt-0.5 shrink-0" />
                <span>Track earnings and payments</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-secondary mt-0.5 shrink-0" />
                <span>Build your counseling practice</span>
              </li>
            </ul>
            <Button className="w-full" variant="secondary" asChild>
              <Link href="/signup">Start as Educator</Link>
            </Button>
          </Card>

          {/* Admins */}
          <Card className="p-8 space-y-6">
            <div className="w-16 h-16 rounded-lg bg-accent/10 flex items-center justify-center">
              <Shield className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-2xl font-semibold">For Admins</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <span>Manage users and permissions</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <span>Monitor platform analytics</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <span>Process payments and refunds</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <span>Generate detailed reports</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <span>Configure platform settings</span>
              </li>
            </ul>
            <Button
              className="w-full bg-transparent"
              variant="outline"
              asChild
            >
              <Link href="/signup">Start as Admin</Link>
            </Button>
          </Card>
        </div>
      </div>
    </section>
  )
}

import { Card } from "@/components/ui/card"
import {
  Search,
  Target,
  FileText,
  BookOpen,
  Video,
  TrendingUp,
  BarChart3,
  Clock,
  MessageSquare,
} from "lucide-react"

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A comprehensive platform designed specifically for college-bound students
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            icon={Search}
            title="College Search & Match"
            description="Discover colleges that match your profile, interests, and goals with our intelligent matching system."
          />

          <FeatureCard
            icon={Target}
            title="Application Tracker"
            description="Stay organized with deadline reminders, requirement checklists, and real-time application status tracking."
          />

          <FeatureCard
            icon={FileText}
            title="Essay Review & Editing"
            description="Get expert feedback on your personal statements and supplemental essays from experienced counselors."
          />

          <FeatureCard
            icon={BookOpen}
            title="Test Prep Resources"
            description="Access SAT/ACT practice tests, study guides, and personalized prep plans to maximize your scores."
          />

          <FeatureCard
            icon={Video}
            title="1-on-1 Video Sessions"
            description="Book personalized counseling sessions with expert advisors via secure video conferencing."
          />

          <FeatureCard
            icon={TrendingUp}
            title="Financial Aid Calculator"
            description="Estimate costs, explore scholarships, and plan your financial aid strategy with our comprehensive tools."
          />

          <FeatureCard
            icon={BarChart3}
            title="Profile Builder"
            description="Create a comprehensive profile showcasing your GPA, test scores, activities, and achievements."
          />

          <FeatureCard
            icon={Clock}
            title="Timeline & Milestones"
            description="Follow a personalized timeline with key milestones tailored to your grade level and goals."
          />

          <FeatureCard
            icon={MessageSquare}
            title="Real-Time Chat"
            description="Stay connected with your counselors through instant messaging for quick questions and support."
          />
        </div>
      </div>
    </section>
  )
}

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType
  title: string
  description: string
}) {
  return (
    <Card className="p-6 space-y-4 hover:shadow-lg transition-shadow">
      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </Card>
  )
}

import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Success Stories
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Hear from students who achieved their college dreams with Pathfinder
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-6 space-y-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-muted-foreground">
              "Pathfinder helped me get into Stanford! The essay review sessions were invaluable, and my counselor
              guided me through every step of the process."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-semibold">
                EW
              </div>
              <div>
                <div className="font-semibold">Emma Wilson</div>
                <div className="text-sm text-muted-foreground">
                  Stanford University '29
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-muted-foreground">
              "The test prep resources boosted my SAT score by 240 points! I couldn't have done it without the
              personalized study plan and practice materials."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-semibold">
                JS
              </div>
              <div>
                <div className="font-semibold">James Smith</div>
                <div className="text-sm text-muted-foreground">
                  Harvard University '29
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-muted-foreground">
              "The application tracker kept me organized and on top of all my deadlines. I got accepted to all 8
              schools I applied to!"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-semibold">
                SL
              </div>
              <div>
                <div className="font-semibold">Sophia Lee</div>
                <div className="text-sm text-muted-foreground">
                  Columbia University '29
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

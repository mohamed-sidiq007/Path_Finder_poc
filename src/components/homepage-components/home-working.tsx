export default function WorkingSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            How Pathfinder Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get started in minutes and transform your college application journey
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
              1
            </div>
            <h3 className="text-xl font-semibold">Create Your Profile</h3>
            <p className="text-muted-foreground">
              Sign up and build your student profile with your academic info, interests, and goals.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
              2
            </div>
            <h3 className="text-xl font-semibold">Find Your Counselor</h3>
            <p className="text-muted-foreground">
              Browse expert counselors by specialty and book your first session with the perfect match.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
              3
            </div>
            <h3 className="text-xl font-semibold">Build Your Strategy</h3>
            <p className="text-muted-foreground">
              Work with your counselor to create a personalized college application strategy and timeline.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
              4
            </div>
            <h3 className="text-xl font-semibold">Achieve Your Goals</h3>
            <p className="text-muted-foreground">
              Track progress, submit applications, and get accepted to your dream schools!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Card } from "@/components/ui/card"

type EmptyStateCardProps = {
  title: string
  description: string
}

export function EmptyStateCard({ title, description }: EmptyStateCardProps) {
  return (
    <Card className="p-8 text-center">
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="text-muted-foreground">{description}</p>
    </Card>
  )
}

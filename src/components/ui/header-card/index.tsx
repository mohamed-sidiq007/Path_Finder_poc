import {
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card"

type PageHeaderProps = {
    title: string
    description: string
}

const CardHeaderComponent = ({
    title,
    description,
}: PageHeaderProps) => {
    return (
        <div>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
        </div>
    )
}

export default CardHeaderComponent

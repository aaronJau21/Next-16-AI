import { MessageSquare, Brain, BarChart3, Trophy } from 'lucide-react'

interface IIHowItWorksData {
    icon: React.ReactNode;
    title: string;
    description: string;
}

export const howItWorksData: IIHowItWorksData[] = [
    {
        icon: <MessageSquare className="size-8 text-primary group-hover:text-primary-glow transition-colors duration-500" />,
        title: "Get Interview Questions",
        description: "Get interview questions from AI and improve your skills",
    },
    {
        icon: <Brain className="size-8 text-primary group-hover:text-primary-glow transition-colors duration-500" />,
        title: "Get Interview Questions",
        description: "Get interview questions from AI and improve your skills",
    },
    {
        icon: <BarChart3 className="size-8 text-primary group-hover:text-primary-glow transition-colors duration-500" />,
        title: "Get Interview Questions",
        description: "Get interview questions from AI and improve your skills",
    },
    {
        icon: <Trophy className="size-8 text-primary group-hover:text-primary-glow transition-colors duration-500" />,
        title: "Get Interview Questions",
        description: "Get interview questions from AI and improve your skills",
    },
]
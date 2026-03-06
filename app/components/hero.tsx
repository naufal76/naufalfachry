// app/page.tsx
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-white to-gray-100 p-8">
      <Card className="max-w-2xl text-center shadow-lg">
        <CardContent>
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            Hi, I’m Marketing 👋
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            A versatile creative and technical professional at IELC, 
            passionate about visual storytelling, translation, and 
            cinematic content creation.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg">View Portfolio</Button>
            <Button size="lg" variant="outline">Contact Me</Button>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}


import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Award } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Passionate developer with 1+ years of experience creating exceptional digital experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed">
              I'm a dedicated web developer specializing in Shopify and WordPress development. My journey began 1 year
              ago, and since then, I've helped over 10 businesses establish their online presence and grow their
              revenue through effective e-commerce solutions.
            </p>

            <p className="text-lg leading-relaxed">
              I believe in creating not just websites, but digital experiences that convert visitors into customers.
              Every project I work on is crafted with attention to detail, performance optimization, and user experience
              in mind.
            </p>

            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">1+ Years Experience</Badge>
              <Badge variant="secondary">10+ Projects Completed</Badge>
              <Badge variant="secondary">E-commerce Specialist</Badge>
            </div>
          </div>

          <div className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <Calendar className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-semibold">Experience</h3>
                    <p className="text-muted-foreground">1+ Years in Web Development</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <MapPin className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-semibold">Location</h3>
                    <p className="text-muted-foreground">Bengaluru, Karnataka</p>
                  </div>
                </div>
              </CardContent>
            </Card>


          </div>
        </div>
      </div>
    </section>
  )
}

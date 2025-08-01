import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"

export function Projects() {
  const projects = [
    {
      title: "R-CEL Wellness",
      description:
        "A comprehensive wellness platform with health tracking, personalized recommendations, and community support.",
      image: "/r-cel-wellness.png",
      tags: ["Shopify", "Liquid", "JavaScript", "CSS"],
      liveUrl: "https://rcelwellness.com/",
      githubUrl: "#",
      category: "Shopify",
    },
    {
      title: "Manny & Olga's Pizza",
      description:
        "A mouthwatering pizza restaurant website featuring online ordering, menu display, and table reservation system.",
      image: "/manny-olga-pizza.png",
      tags: ["WordPress", "PHP", "WooCommerce", "Custom Post Types"],
      liveUrl: "https://www.mannyandolgas.com/",
      githubUrl: "#",
      category: "WordPress",
    },
    {
      title: "Nicholas Joseph Clothing",
      description: "An elegant e-commerce platform for a premium clothing brand, featuring product showcases and seamless shopping experience.",
      image: "/nicholas-joseph-clothing.png",
      tags: ["WordPress", "PHP", "JavaScript", "SEO"],
      liveUrl: "http://13.233.193.52/",
      githubUrl: "#",
      category: "WordPress",
    },
    {
      title: "Taste of Belgium",
      description:
        "A delightful WordPress website for an authentic Belgian restaurant, featuring menu management, event booking, and gallery.",
      image: "/taste-of-belgium.png",
      tags: ["WordPress", "PHP", "WooCommerce", "Custom Theme"],
      liveUrl: "https://tasteofbelgium.com/",
      githubUrl: "#",
      category: "WordPress",
    },
    {
      title: "SOPO Eats",
      description:
        "A vibrant food community platform where culinary enthusiasts can explore recipes, join cooking courses, and connect with fellow food lovers.",
      image: "/sopo-eats.png",
      tags: ["WordPress", "PHP", "LearnDash", "BuddyPress"],
      liveUrl: "http://13.232.176.65/home/",
      githubUrl: "#",
      category: "WordPress",
    },
    {
      title: "Enda Sportswear",
      description:
        "A premium e-commerce platform for high-performance athletic wear, featuring size customization, detailed product visualization, and seamless checkout experience.",
      image: "/enda-sportswear.png",
      tags: ["Shopify", "Subscription API", "JavaScript", "Liquid"],
      liveUrl: "https://www.endasportswear.com/",
      githubUrl: "#",
      category: "Shopify",
    },
  ]

  return (
    <section id="projects" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work in Shopify and WordPress development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform hover:scale-105"
                />
                <Badge
                  className="absolute top-4 left-4"
                  variant={project.category === "Shopify" ? "default" : "secondary"}
                >
                  {project.category}
                </Badge>
              </div>

              <div className="flex flex-col flex-grow p-6">
                <CardHeader className="p-0 mb-4">
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <CardDescription className="mt-4">{project.description}</CardDescription>
                </CardHeader>

                <div className="mt-auto pt-4">
                  <Button size="sm" className="w-full" asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Site
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

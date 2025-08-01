import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

export function Skills() {
  const technicalSkills = [
    { name: "Shopify Development", level: 95 },
    { name: "WordPress Development", level: 90 },
    { name: "Liquid Templating", level: 92 },
    { name: "PHP", level: 85 },
    { name: "JavaScript", level: 88 },
    { name: "React", level: 80 },
    { name: "CSS/SCSS", level: 90 },
    { name: "HTML5", level: 95 },
  ]

  const tools = [
    "Shopify CLI",
    "WooCommerce",
    "Elementor",
    "ACF",
    "Git",
    "Figma",
    "Photoshop",
    "Google Analytics",
    "SEO Tools",
    "Webpack",
  ]

  const services = [
    "Custom Theme Development",
    "E-commerce Store Setup",
    "Plugin Development",
    "Performance Optimization",
    "SEO Implementation",
    "Responsive Design",
    "Third-party Integrations",
    "Maintenance & Support",
  ]

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Skills & Expertise</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I use to bring your ideas to life
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Technical Skills */}
          <Card>
            <CardHeader>
              <CardTitle>Technical Skills</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {technicalSkills.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">{skill.name}</span>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Tools & Technologies */}
          <Card>
            <CardHeader>
              <CardTitle>Tools & Technologies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <Badge key={tool} variant="outline">
                    {tool}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Services */}
          <Card>
            <CardHeader>
              <CardTitle>Services Offered</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {services.map((service) => (
                  <li key={service} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-sm">{service}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

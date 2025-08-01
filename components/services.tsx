import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingCart, WorkflowIcon as Wordpress, Palette, Zap, Search, Headphones } from "lucide-react"

export function Services() {
  const services = [
    {
      icon: ShoppingCart,
      title: "Shopify Development",
      description: "Custom Shopify themes, app development, and store optimization for maximum conversions.",
      features: ["Custom Theme Development", "App Integration", "Performance Optimization", "Mobile Responsive Design"],
    },
    {
      icon: Wordpress,
      title: "WordPress Development",
      description: "Custom WordPress websites, plugin development, and content management solutions.",
      features: ["Custom Theme Creation", "Plugin Development", "WooCommerce Integration", "Content Management"],
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "User-centered design approach to create intuitive and engaging digital experiences.",
      features: ["Wireframing & Prototyping", "Responsive Design", "User Experience Optimization", "Brand Integration"],
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Speed up your website and improve user experience with advanced optimization techniques.",
      features: ["Page Speed Optimization", "Image Compression", "Code Minification", "CDN Implementation"],
    },
    {
      icon: Search,
      title: "SEO Implementation",
      description: "Improve your search engine rankings with technical SEO and content optimization.",
      features: ["Technical SEO Audit", "On-page Optimization", "Schema Markup", "Site Structure Optimization"],
    },
    {
      icon: Headphones,
      title: "Maintenance & Support",
      description: "Ongoing website maintenance, updates, and technical support to keep your site running smoothly.",
      features: ["Regular Updates", "Security Monitoring", "Backup Management", "24/7 Technical Support"],
    },
  ]

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive web development services to help your business succeed online
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

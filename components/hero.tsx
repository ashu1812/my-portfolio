import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          <div className="relative w-32 h-32 mx-auto mb-8">
            <div className="relative w-full h-full overflow-hidden rounded-full border-4 border-primary/20">
              <Image
                src="/profile.jpg"
                alt="Ashutosh Srivastava"
                fill
                className="object-cover"
                style={{
                  objectPosition: 'center 25%', // Adjust this to center your face
                }}
                priority
              />
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight">
              Hi, I'm <span className="text-primary">Ashutosh Srivastava</span>
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto">Shopify & WordPress Developer</p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              I create stunning e-commerce experiences and custom websites that drive results. Specializing in Shopify
              stores and WordPress solutions for businesses of all sizes.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" asChild>
              <a href="#projects">View My Work</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#contact">Get In Touch</a>
            </Button>
          </div>

          <div className="flex justify-center space-x-6">
            <Button variant="ghost" size="icon" asChild>
              <a href="https://github.com/ashu1812" target="_blank" rel="noopener noreferrer">
                <Github className="h-6 w-6" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://www.linkedin.com/in/ashutosh-srivastava-005433203/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-6 w-6" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="mailto:ashutoshs919@gmail.com">
                <Mail className="h-6 w-6" />
              </a>
            </Button>
          </div>

          <div className="animate-bounce">
            <ArrowDown className="h-6 w-6 mx-auto text-muted-foreground" />
          </div>
        </div>
      </div>
    </section>
  )
}

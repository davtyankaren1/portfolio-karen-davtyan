"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "lucide-react"
import { motion } from "framer-motion"
import { useTranslation } from "react-i18next"
import Image from "next/image"

export default function Projects() {
  const { t } = useTranslation()

  const projects = [
    {
      title: "Epicerie Caravane",
      description: t("epicerieDesc"),
      image: "/images/epicerie-caravane.png",
      technologies: ["Next.js", "Redux Toolkit", "PostgreSQL", "Google Maps API", "SystemPay"],
      liveUrl: "https://epicerecaravane.fr",
      featured: true,
    },
    {
      title: "Strasbourg Catering Platform",
      description: t("cateringDesc"),
      image: "/images/catering-platform.png",
      technologies: ["Next.js", "SSR", "ISR", "SSG", "Telegram Bot API"],
      featured: true,
    },
    {
      title: "DeFi Trading Platform (Hedge3)",
      description: t("defiDesc"),
      image: "/images/defi-platform.png",
      technologies: ["React.js", "Web3.js", "ApexCharts", "Redux Toolkit", "CoinGecko API"],
      demoUrl: "#", // You can add the actual demo URL here
      featured: true,
    },
    {
      title: "Data Analytics Platform (Origin Reports)",
      description: t("analyticsDesc"),
      image: "/images/analytics-platform.png",
      technologies: ["React.js", "D3.js", "Node.js", "MySQL", "Express.js"],
      demoUrl: "#", // You can add the actual demo URL here
      featured: false,
    },
    {
      title: "Medical Appointment System",
      description: t("medicalDesc"),
      image: "/images/medical-platform.png",
      technologies: ["React.js", "Next.js", "TypeScript", "GraphQL", "Strapi"],
      demoUrl: "#", // You can add the actual demo URL here
      featured: false,
    },
    {
      title: t("guesthouseTitle"), // Made translatable
      description: t("guesthouseDesc"),
      image: "/images/aygetnak-guesthouse.png",
      technologies: ["Next.js", "React.js", "Swiper", "SEO", "Admin Panel"],
      featured: false,
      // No demoUrl - removed demo button
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t("featuredProjects")}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t("projectsDescription")}</p>
        </motion.div>

        <div className="grid gap-8">
          {/* Featured Projects */}
          <div className="grid gap-8">
            {projects
              .filter((project) => project.featured)
              .map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="overflow-hidden">
                    <div className="md:flex">
                      <div className="md:w-1/2">
                        <div className="relative h-64 md:h-full group">
                          <Image
                            src={project.image || "/placeholder.svg"}
                            alt={project.title}
                            fill
                            className="object-cover"
                          />
                          {/* Dark blue overlay */}
                          <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-blue-900/30 transition-colors duration-300"></div>
                        </div>
                      </div>
                      <div className="md:w-1/2">
                        <CardHeader>
                          <CardTitle className="text-xl text-blue-600">{project.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-700 mb-4">{project.description}</p>
                          <div className="flex flex-wrap gap-2 mb-6">
                            {project.technologies.map((tech, techIndex) => (
                              <Badge key={techIndex} variant="secondary" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex gap-4">
                            {project.liveUrl && (
                              <Button asChild size="sm">
                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="w-4 h-4 mr-2" />
                                  {t("liveDemo")}
                                </a>
                              </Button>
                            )}
                            {project.demoUrl && (
                              <Button asChild size="sm" variant="outline">
                                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="w-4 h-4 mr-2" />
                                  {t("demo")}
                                </a>
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
          </div>

          {/* Other Projects */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects
              .filter((project) => !project.featured)
              .map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full">
                    <div className="relative h-48 group">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        fill
                        className="object-cover rounded-t-lg"
                      />
                      {/* Dark blue overlay */}
                      <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-blue-900/30 transition-colors duration-300 rounded-t-lg"></div>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg text-blue-600">{project.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 text-sm mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-1 mb-4">
                        {project.technologies.slice(0, 3).map((tech, techIndex) => (
                          <Badge key={techIndex} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                        {project.technologies.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{project.technologies.length - 3}
                          </Badge>
                        )}
                      </div>
                      <div className="flex gap-2">
                        {project.demoUrl && (
                          <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-3 h-3 mr-1" />
                              {t("demo")}
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}

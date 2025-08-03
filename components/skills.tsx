"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { useTranslation } from "react-i18next"

const skillCategories = [
  {
    titleKey: "frontendTechnologies",
    skills: [
      { name: "React.js", icon: "⚛️" },
      { name: "Next.js", icon: "▲" },
      { name: "TypeScript", icon: "🔷" },
      { name: "JavaScript", icon: "🟨" },
      { name: "Redux", icon: "🔄" },
      { name: "Redux Toolkit", icon: "🛠️" },
      { name: "MobX", icon: "📦" },
      { name: "React Query", icon: "🔍" },
      { name: "TanStack Query", icon: "📊" },
    ],
  },
  {
    titleKey: "stylingUI",
    skills: [
      { name: "SCSS", icon: "🎨" },
      { name: "CSS", icon: "🎨" },
      { name: "Styled Components", icon: "💅" },
      { name: "Bootstrap", icon: "🅱️" },
      { name: "Ant Design", icon: "🐜" },
      { name: "Material UI", icon: "🎯" },
      { name: "Framer Motion", icon: "🎬" },
      { name: "GSAP", icon: "⚡" },
    ],
  },
  {
    titleKey: "backendDatabase",
    skills: [
      { name: "Node.js", icon: "🟢" },
      { name: "Express.js", icon: "🚀" },
      { name: "MySQL", icon: "🐬" },
      { name: "PostgreSQL", icon: "🐘" },
      { name: "REST API", icon: "🔗" },
      { name: "GraphQL", icon: "📈" },
      { name: "Apollo", icon: "🚀" },
      { name: "Strapi", icon: "📝" },
    ],
  },
  {
    titleKey: "toolsLibraries",
    skills: [
      { name: "Formik", icon: "📝" },
      { name: "Yup", icon: "✅" },
      { name: "i18next", icon: "🌐" },
      { name: "ApexCharts", icon: "📊" },
      { name: "D3.js", icon: "📈" },
      { name: "Web3.js", icon: "⛓️" },
      { name: "Google Maps API", icon: "🗺️" },
      { name: "WordPress", icon: "📰" },
    ],
  },
]

export default function Skills() {
  const { t } = useTranslation()

  return (
    <section id="skills" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t("technicalSkills")}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t("skillsDescription")}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.titleKey}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-xl text-blue-600">{t(category.titleKey)}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{
                          duration: 0.5,
                          delay: categoryIndex * 0.1 + skillIndex * 0.05,
                        }}
                        viewport={{ once: true }}
                      >
                        <Badge variant="secondary" className="text-sm py-1 px-3 hover:bg-blue-100 transition-colors">
                          <span className="mr-2">{skill.icon}</span>
                          {skill.name}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

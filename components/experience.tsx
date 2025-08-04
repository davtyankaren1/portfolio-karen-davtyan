"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function Experience() {
  const { t } = useTranslation();

  const experiences = [
    {
      title: t("freelanceDeveloper"),
      company: t("selfEmployed"),
      period: `Февраль 2025 - ${t("present")}`,
      location: t("remote"),
      website: "https://epicerecaravane.fr",
      description: [
        t("freelanceDesc1"),
        t("freelanceDesc2"),
        t("freelanceDesc3"),
        t("freelanceDesc4"),
        t("freelanceDesc5"),
        t("freelanceDesc6")
      ],
      technologies: [
        "React.js",
        "Next.js",
        "TypeScript",
        "Redux Toolkit",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Google Maps API",
        "SystemPay",
        "Web3.js",
        "ApexCharts"
      ]
    },
    {
      title: t("fullStackDeveloperTitle"),
      company: "Cretrix LLC",
      period: "Февраль 2023 - Март 2024",
      location: t("office"),
      description: [
        t("cretrixDesc1"),
        t("cretrixDesc2"),
        t("cretrixDesc3"),
        t("cretrixDesc4"),
        t("cretrixDesc5"),
        t("cretrixDesc6")
      ],
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MySQL",
        "D3.js",
        "SCSS",
        "Figma"
      ]
    },
    {
      title: t("frontendDeveloperTitle"),
      company: "Aimit Company",
      period: "Сентябрь 2020 - Декабрь 2022",
      location: t("office"),
      website: "https://aimit.company/",
      description: [
        t("aimítDesc1"),
        t("aimítDesc2"),
        t("aimítDesc3"),
        t("aimítDesc4"),
        t("aimítDesc5"),
        t("aimítDesc6")
      ],
      technologies: [
        "React.js",
        "Next.js",
        "Redux",
        "MobX",
        "TypeScript",
        "SCSS",
        "Styled Components",
        "Formik",
        "Yup",
        "Framer Motion",
        "GSAP",
        "Ant Design",
        "Material UI",
        "GraphQL",
        "Strapi"
      ]
    }
  ];

  return (
    <section id='experience' className='py-20 px-4'>
      <div className='container mx-auto max-w-6xl'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className='text-center mb-16'
        >
          <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-4'>
            {t("workExperience")}
          </h2>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            {t("experienceDescription")}
          </p>
        </motion.div>

        <div className='space-y-8'>
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className='transition-shadow'>
                <CardHeader>
                  <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
                    <div>
                      <CardTitle className='text-xl text-blue-600'>
                        {exp.title}
                      </CardTitle>
                      <div className='flex items-center gap-4 text-gray-600 mt-2'>
                        <span className='font-semibold'>{exp.company}</span>
                        {exp.website && (
                          <a
                            href={exp.website}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='flex items-center gap-1 text-blue-600 hover:underline'
                          >
                            <ExternalLink className='w-4 h-4' />
                            {t("visit")}
                          </a>
                        )}
                      </div>
                    </div>
                    <div className='flex flex-col gap-2 text-sm text-gray-600'>
                      <div className='flex items-center gap-2'>
                        <Calendar className='w-4 h-4' />
                        <span>{exp.period}</span>
                      </div>
                      <div className='flex items-center gap-2'>
                        <MapPin className='w-4 h-4' />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className='space-y-2 mb-6'>
                    {exp.description.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className='text-gray-700 flex items-start gap-2'
                      >
                        <span className='text-blue-600 mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0'></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className='flex flex-wrap gap-2'>
                    {exp.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant='outline'
                        className='text-xs'
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client"

import { Button } from "@/components/ui/button"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import Image from "next/image"

export default function LanguageSelector() {
  const { i18n } = useTranslation()

  const toggleLanguage = () => {
    const newLang = i18n.language === "ru" ? "en" : "ru"
    i18n.changeLanguage(newLang)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-4 right-4 z-50"
    >
      <Button
        onClick={toggleLanguage}
        variant="outline"
        size="sm"
        className="bg-white/90 backdrop-blur-sm border-gray-200 hover:bg-white shadow-lg p-2"
      >
        <div className="relative w-6 h-4 rounded-sm overflow-hidden">
          <Image
            src={i18n.language === "ru" ? "/flags/uk-flag.png" : "/flags/russia-flag.png"}
            alt={i18n.language === "ru" ? "Switch to English" : "Switch to Russian"}
            fill
            className="object-cover"
          />
        </div>
      </Button>
    </motion.div>
  )
}

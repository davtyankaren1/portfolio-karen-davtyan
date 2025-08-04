"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  MapPin,
  Calendar,
  Download,
  User,
  GraduationCap,
  Globe
} from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Image from "next/image";

export default function Hero() {
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const language = localStorage.getItem("i18nextLng");
    if (!language) {
      localStorage.setItem("i18nextLng", "ru"); // Set default language to Russian
      i18n.changeLanguage("ru"); // Change language to Russian
    }
  }, [i18n]);

  const handleDownloadCV = () => {
    setLoading(true);

    const language = localStorage.getItem("i18nextLng");
    const fileName =
      language === "en" || language?.includes("en")
        ? "Karen-Davtyan-CV-en.pdf" // English CV
        : "Karen-Davtyan-CV-rus.pdf"; // Russian CV

    const link = document.createElement("a");
    link.href = `/${fileName}`; // Use the file name based on the language
    link.download = fileName;
    link.click();

    setLoading(false);
  };

  // Handle language change and update localStorage
  const handleLanguageChange = (lang: string) => {
    localStorage.setItem("i18nextLng", lang); // Update language in localStorage
    i18n.changeLanguage(lang); // Change language in i18next
  };

  return (
    <section className='min-h-screen flex items-center justify-center px-4 py-20'>
      {loading && (
        <div className='fixed inset-0 bg-white  flex justify-center items-center z-50'>
          <div className='w-16 h-16 border-4 border-t-blue-600 border-transparent rounded-full animate-spin'></div>
        </div>
      )}

      <div className='container mx-auto max-w-7xl'>
        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className='text-center lg:text-left space-y-8'
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className='relative mx-auto lg:mx-0 w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl'
            >
              <Image
                src='/images/karen-profile.jpg'
                alt='Karen Davtyan'
                fill
                className='object-cover'
              />
            </motion.div>

            <div className='space-y-4'>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className='text-4xl md:text-6xl font-bold text-gray-900'
              >
                {t("fullName")}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className='text-xl md:text-2xl text-blue-600 font-semibold'
              >
                {t("fullStackDeveloper")}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className='flex flex-wrap justify-center lg:justify-start gap-4 text-gray-600'
              >
                <div className='flex items-center gap-2'>
                  <Calendar className='w-4 h-4' />
                  <span>{t("yearsExperience")}</span>
                </div>
                <div className='flex items-center gap-2'>
                  <MapPin className='w-4 h-4' />
                  <span>{t("location")}</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className='flex flex-wrap justify-center lg:justify-start gap-2'
              >
                <Badge variant='secondary'>React.js</Badge>
                <Badge variant='secondary'>Next.js</Badge>
                <Badge variant='secondary'>TypeScript</Badge>
                <Badge variant='secondary'>Node.js</Badge>
                <Badge variant='secondary'>Full Stack</Badge>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className='flex justify-center lg:justify-start'
            >
              <Button
                size='lg'
                className='bg-blue-600 hover:bg-blue-700 w-[200px] h-12 flex items-center justify-center'
                onClick={handleDownloadCV}
                disabled={loading} // Disable button while loading
              >
                {loading ? (
                  <span className='animate-spin'>🔄</span> // Spinner while loading
                ) : (
                  <>
                    <Download className='w-5 h-5 mr-2' />
                    {t("downloadCV")}
                  </>
                )}
              </Button>
            </motion.div>

            <div className='mt-4'>
              <div className='flex justify-center lg:justify-start space-x-4'>
                <Button
                  onClick={() => handleLanguageChange("ru")}
                  className='py-2 px-4 rounded-full border-2 border-gray-300 bg-gray-100 text-gray-600 hover:bg-blue-600 hover:text-white transition-all duration-200'
                >
                  Русский
                </Button>
                <Button
                  onClick={() => handleLanguageChange("en")}
                  className='py-2 px-4 rounded-full border-2 border-gray-300 bg-gray-100 text-gray-600 hover:bg-blue-600 hover:text-white transition-all duration-200'
                >
                  English
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Right Column - About Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className='space-y-4'
          >
            <div className='space-y-4'>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Card>
                  <CardContent className='p-4'>
                    <div className='flex items-center gap-2 mb-3'>
                      <User className='w-5 h-5 text-blue-600' />
                      <h3 className='text-base font-semibold'>
                        {t("personalInfo")}
                      </h3>
                    </div>
                    <div className='space-y-1 text-sm text-gray-600'>
                      <p>
                        <strong>{t("born")}:</strong> {t("bornDate")}
                      </p>
                      <p>
                        <strong>{t("email")}:</strong> davityankaren1@gmail.com
                      </p>
                      <p>
                        <strong>{t("telegram")}:</strong> @Davtian1
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <Card>
                  <CardContent className='p-4'>
                    <div className='flex items-center gap-2 mb-3'>
                      <GraduationCap className='w-5 h-5 text-blue-600' />
                      <h3 className='text-base font-semibold'>
                        {t("education")}
                      </h3>
                    </div>
                    <div className='space-y-1 text-sm text-gray-600'>
                      <p>
                        <strong>{t("university")}:</strong>{" "}
                        {t("universityName")}
                      </p>
                      <p>
                        <strong>{t("degree")}:</strong> {t("degreeName")}
                      </p>
                      <p>
                        <strong>{t("years")}:</strong> 2016 - 2020
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <Card>
                  <CardContent className='p-4'>
                    <div className='flex items-center gap-2 mb-3'>
                      <Globe className='w-5 h-5 text-blue-600' />
                      <h3 className='text-base font-semibold'>
                        {t("languages")}
                      </h3>
                    </div>
                    <div className='space-y-2'>
                      <div className='flex items-center justify-between'>
                        <Badge variant='default' className='text-xs'>
                          Армянский
                        </Badge>
                        <span className='text-xs text-gray-600'>
                          {t("native")}
                        </span>
                      </div>
                      <div className='flex items-center justify-between'>
                        <Badge variant='secondary' className='text-xs'>
                          Русский
                        </Badge>
                        <span className='text-xs text-gray-600'>
                          {t("advanced")} (B2)
                        </span>
                      </div>
                      <div className='flex items-center justify-between'>
                        <Badge variant='outline' className='text-xs'>
                          English
                        </Badge>
                        <span className='text-xs text-gray-600'>
                          {t("proficient")} (C1)
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import { Mail, Send, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function Contact() {
  const { t } = useTranslation();

  return (
    <section id='contact' className='py-20 px-4'>
      <div className='container mx-auto max-w-4xl'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className='text-center mb-16'
        >
          <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-4'>
            {t("getInTouch")}
          </h2>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            {t("contactDescription")}
          </p>
        </motion.div>

        <div className='text-center space-y-8'>
          {/* Contact Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className='flex flex-col sm:flex-row gap-6 justify-center items-center'
          >
            <Button
              asChild
              size='lg'
              variant='outline'
              className='w-full sm:w-auto bg-white hover:bg-gray-50 border-2 border-gray-200 hover:border-blue-300 transition-all duration-300'
            >
              <a
                href='mailto:davityankaren1@gmail.com'
                className='flex items-center gap-3 text-gray-700 hover:text-blue-600'
              >
                <Mail className='w-5 h-5' />
                <span className='font-medium'>davityankaren1@gmail.com</span>
              </a>
            </Button>

            <Button
              asChild
              size='lg'
              variant='outline'
              className='w-full sm:w-auto bg-white hover:bg-gray-50 border-2 border-gray-200 hover:border-blue-300 transition-all duration-300'
            >
              <a
                href='https://t.me/Davtian1'
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center gap-3 text-gray-700 hover:text-blue-600'
              >
                <Send className='w-5 h-5' />
                <span className='font-medium'>@Davtian1</span>
              </a>
            </Button>

            <Button
              asChild
              size='lg'
              variant='outline'
              className='w-full sm:w-auto bg-white hover:bg-gray-50 border-2 border-gray-200 hover:border-blue-300 transition-all duration-300'
            >
              <a
                href='https://www.linkedin.com/in/davtian1/'
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center gap-3 text-gray-700 hover:text-blue-600'
              >
                <Linkedin className='w-5 h-5' />
                <span className='font-medium'>linkedin.com/in/davtian1</span>
              </a>
            </Button>
          </motion.div>

          {/* Available Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className='bg-gray-50 rounded-lg p-8'
          >
            <h3 className='text-xl font-semibold mb-6 text-gray-900'>
              {t("availableFor")}
            </h3>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-4 text-gray-700'>
              <div className='flex items-center gap-2'>
                <span className='w-2 h-2 bg-blue-600 rounded-full'></span>
                <span>{t("fullStackDev")}</span>
              </div>
              <div className='flex items-center gap-2'>
                <span className='w-2 h-2 bg-blue-600 rounded-full'></span>
                <span>{t("reactProjects")}</span>
              </div>
              <div className='flex items-center gap-2'>
                <span className='w-2 h-2 bg-blue-600 rounded-full'></span>
                <span>{t("ecommerceSolutions")}</span>
              </div>
              <div className='flex items-center gap-2'>
                <span className='w-2 h-2 bg-blue-600 rounded-full'></span>
                <span>{t("apiDevelopment")}</span>
              </div>
              <div className='flex items-center gap-2'>
                <span className='w-2 h-2 bg-blue-600 rounded-full'></span>
                <span>{t("consulting")}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";
import { asset } from "@/lib/asset";

import { motion } from "framer-motion";
import { Mail, MapPin, Linkedin, Github, Instagram, Download, ArrowUpRight } from "lucide-react";

const EMAIL = "alikhaledomar8@gmail.com";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Role at your company")}`;
// opens a WhatsApp chat with this number (app on phones, web on desktop)
export const WHATSAPP = "https://wa.me/201068380630";

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

const secondary =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap px-3 sm:px-5 py-3 [&_svg]:shrink-0 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900/60 text-sm font-semibold text-gray-800 dark:text-gray-200 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition";

export default function ContactForm() {
  return (
    <section id="contact" className="py-20 px-4 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="p-6 sm:p-8 md:p-12 rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/60 shadow-sm text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Get In <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">Touch</span>
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-lg mx-auto text-sm md:text-base">
          Open to full-time remote roles. Email me or message me on WhatsApp or LinkedIn, and I&apos;ll reply within a day.
        </p>

        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:justify-center">
          <a
            href={MAILTO}
            className="col-span-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-lg shadow-blue-500/25 transition"
          >
            <Mail size={18} /> Email me
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={secondary}>
            <WhatsAppIcon /> WhatsApp <ArrowUpRight size={14} />
          </a>
          <a href="https://linkedin.com/in/ali-khaled-29488a276" target="_blank" rel="noopener noreferrer" className={secondary}>
            <Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} />
          </a>
          <a href="https://github.com/alikhaled3" target="_blank" rel="noopener noreferrer" className={secondary}>
            <Github size={18} /> GitHub <ArrowUpRight size={14} />
          </a>
          <a href={asset("/Ali_Khaled_CV.pdf")} download="Ali_Khaled_CV.pdf" className={secondary}>
            <Download size={18} /> Download CV
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-gray-600 dark:text-gray-400">
          <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400">
            <Mail size={15} /> {EMAIL}
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-green-600 dark:hover:text-green-500"
            aria-label="WhatsApp +20 106 838 0630"
          >
            <WhatsAppIcon size={15} /> +20 106 838 0630
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin size={15} /> Nasr City, Cairo (GMT+2)
          </span>
          <a
            href="https://www.instagram.com/ali_khaled.___/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-pink-600"
            aria-label="Instagram"
          >
            <Instagram size={15} /> Instagram
          </a>
        </div>
      </motion.div>
    </section>
  );
}

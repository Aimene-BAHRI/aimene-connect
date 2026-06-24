"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  FaArrowUp,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaMoon,
  FaPhoneAlt,
  FaPlaneDeparture,
  FaSun,
  FaTelegramPlane,
  FaTiktok,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { IoLanguage } from "react-icons/io5";

import type { SiteContent } from "@/data/site";

const socialIcons = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  tiktok: FaTiktok,
  youtube: FaYoutube,
  linkedin: FaLinkedinIn,
  telegram: FaTelegramPlane,
};

const translations = {
  en: {
    subtitle: "Your trusted travel partner.",
    socials: "Social Links",
    booking: "Book a Trip",
    contact: "Contact",
    call: "Call Now",
    whatsapp: "WhatsApp",
    directions: "Get Directions",
    hours: "Business Hours",
    send: "Send Booking Request",
    form: {
      name: "Customer Name",
      phone: "Phone Number",
      destination: "Destination",
      date: "Travel Date",
      message: "Message",
    },
  },
  fr: {
    subtitle: "Votre partenaire de voyage de confiance.",
    socials: "Réseaux",
    booking: "Réserver",
    contact: "Contact",
    call: "Appeler",
    whatsapp: "WhatsApp",
    directions: "Itinéraire",
    hours: "Horaires",
    send: "Envoyer la demande",
    form: {
      name: "Nom du client",
      phone: "Téléphone",
      destination: "Destination",
      date: "Date de voyage",
      message: "Message",
    },
  },
  ar: {
    subtitle: "شريكك الموثوق للسفر.",
    socials: "روابط التواصل",
    booking: "احجز رحلة",
    contact: "التواصل",
    call: "اتصل الآن",
    whatsapp: "واتساب",
    directions: "الاتجاهات",
    hours: "ساعات العمل",
    send: "إرسال الطلب",
    form: {
      name: "اسم العميل",
      phone: "رقم الهاتف",
      destination: "الوجهة",
      date: "تاريخ السفر",
      message: "الرسالة",
    },
  },
} as const;

type Locale = keyof typeof translations;

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      id={id}
      className="mx-auto w-[min(1120px,calc(100%-28px))] py-12"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="h-[3px] w-10 rounded-full bg-gold" />
        <h2 className="font-display text-2xl font-semibold md:text-4xl">
          {title}
        </h2>
      </div>
      {children}
    </motion.section>
  );
}

export function HomeClient({ content }: { content: SiteContent }) {
  const [dark, setDark] = useState(false);
  const [locale, setLocale] = useState<Locale>("en");
  const t = translations[locale];
  const phone = content.contacts.find((item) => item.type === "phone");
  const whatsapp = content.contacts.find((item) => item.type === "whatsapp");
  const maps = content.contacts.find((item) => item.type === "map");

  function submitBooking(formData: FormData) {
    const name = String(formData.get("name") || "");
    const phoneNumber = String(formData.get("phone") || "");
    const destination = String(formData.get("destination") || "");
    const travelDate = String(formData.get("travelDate") || "");
    const message = String(formData.get("message") || "");
    const text = [
      `Booking request from ${name}`,
      `Phone: ${phoneNumber}`,
      `Destination: ${destination}`,
      `Travel Date: ${travelDate}`,
      `Message: ${message}`,
    ].join("\n");
    if (whatsapp?.href) {
      window.open(
        `${whatsapp.href}?text=${encodeURIComponent(text)}`,
        "_blank",
      );
    }
  }

  return (
    <div className={dark ? "dark" : ""}>
      <div className="relative overflow-x-hidden text-navy dark:bg-ink dark:text-white">
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_12%_14%,rgba(247,167,19,0.22),transparent_22%),radial-gradient(circle_at_84%_10%,rgba(135,171,204,0.28),transparent_28%),linear-gradient(180deg,#f4efe4_0%,#eef4f9_48%,#fbfdff_100%)] dark:bg-[radial-gradient(circle_at_12%_14%,rgba(247,167,19,0.16),transparent_22%),radial-gradient(circle_at_84%_10%,rgba(135,171,204,0.15),transparent_28%),linear-gradient(180deg,#091423_0%,#102743_48%,#091423_100%)]" />

        <header className="glass fixed left-1/2 top-3 z-30 flex w-[min(1120px,calc(100%-24px))] -translate-x-1/2 items-center justify-between rounded-[20px] px-3 py-2">
          <a href="#top" className="flex items-center gap-3 no-underline">
            <div className="gold-ring grid h-11 w-11 place-items-center rounded-full bg-white/90">
              <Image
                src="/aimene-logo.png"
                alt="Aimene Tourisme logo"
                width={32}
                height={32}
              />
            </div>
            <div>
              <strong className="font-display text-sm md:text-base">
                Aimene Connect
              </strong>
            </div>
          </a>
          <div className="flex items-center gap-2">
            <button
              className="glass rounded-full p-3"
              onClick={() => setDark((value) => !value)}
              aria-label="Toggle theme"
            >
              {dark ? <FaSun /> : <FaMoon />}
            </button>
            <label className="glass flex items-center gap-2 rounded-full px-3 py-2">
              <IoLanguage />
              <select
                className="bg-transparent text-sm outline-none"
                value={locale}
                onChange={(event) => setLocale(event.target.value as Locale)}
                aria-label="Language"
              >
                <option value="en">EN</option>
                <option value="fr">FR</option>
                <option value="ar">AR</option>
              </select>
            </label>
          </div>
        </header>

        <main id="top">
          <section className="relative min-h-[96vh] px-4 pb-10 pt-28">
            <div className="absolute inset-0">
              <Image
                src={content.heroImage}
                alt="Travel scene"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-navy/20 via-navy/45 to-navy/90" />
            </div>
            <div className="relative mx-auto flex min-h-[calc(96vh-72px)] w-[min(1120px,100%)] items-end">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-[720px] text-white"
              >
                <div className="gold-ring mb-6 inline-flex rounded-[28px] bg-white/90 p-4">
                  <Image
                    src="/aimene-logo.png"
                    alt="Aimene Tourisme logo"
                    width={120}
                    height={120}
                    priority
                  />
                </div>
                <h1 className="font-display text-5xl font-bold leading-[0.92] tracking-tight md:text-8xl">
                  {content.name}
                </h1>
                <p className="mt-4 max-w-[540px] text-lg text-white/85 md:text-xl">
                  {content.subtitle || t.subtitle}
                </p>
                <div className="mt-8 grid gap-3 md:grid-cols-4">
                  <Link
                    className="rounded-2xl bg-gold px-5 py-4 text-center font-semibold text-navy no-underline shadow-premium"
                    href={phone?.href || "#"}
                  >
                    <span className="inline-flex items-center gap-2">
                      <FaPhoneAlt /> {t.call}
                    </span>
                  </Link>
                  <Link
                    className="glass rounded-2xl px-5 py-4 text-center no-underline"
                    href={whatsapp?.href || "#"}
                  >
                    <span className="inline-flex items-center gap-2">
                      <FaWhatsapp /> {t.whatsapp}
                    </span>
                  </Link>
                  <a
                    className="glass rounded-2xl px-5 py-4 text-center no-underline"
                    href="#booking"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FaPlaneDeparture /> {t.booking}
                    </span>
                  </a>
                  <Link
                    className="glass rounded-2xl px-5 py-4 text-center no-underline"
                    href={maps?.href || "#"}
                  >
                    <span className="inline-flex items-center gap-2">
                      <FaMapMarkerAlt /> {t.directions}
                    </span>
                  </Link>
                </div>
              </motion.div>
            </div>
          </section>

          <Section id="socials" title={t.socials}>
            <div className="flex flex-wrap gap-3">
              {content.socials.map((social) => {
                const Icon =
                  socialIcons[social.platform as keyof typeof socialIcons];
                return (
                  <motion.a
                    whileHover={{ y: -4, scale: 1.05 }}
                    key={social.platform}
                    href={social.href}
                    className="glass flex h-14 w-14 items-center justify-center rounded-2xl text-lg no-underline"
                    aria-label={social.platform}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon />
                  </motion.a>
                );
              })}
            </div>
          </Section>

          <Section id="booking" title={t.booking}>
            <form
              action={submitBooking}
              className="glass grid gap-3 rounded-[28px] p-5 md:grid-cols-2"
            >
              <input
                className="rounded-2xl border border-navy/10 bg-white/60 px-4 py-4 outline-none dark:bg-white/10"
                name="name"
                placeholder={t.form.name}
                required
              />
              <input
                className="rounded-2xl border border-navy/10 bg-white/60 px-4 py-4 outline-none dark:bg-white/10"
                name="phone"
                placeholder={t.form.phone}
                required
              />
              <input
                className="rounded-2xl border border-navy/10 bg-white/60 px-4 py-4 outline-none dark:bg-white/10"
                name="destination"
                placeholder={t.form.destination}
                required
              />
              <input
                className="rounded-2xl border border-navy/10 bg-white/60 px-4 py-4 outline-none dark:bg-white/10"
                name="travelDate"
                type="date"
              />
              <textarea
                className="min-h-36 rounded-2xl border border-navy/10 bg-white/60 px-4 py-4 outline-none dark:bg-white/10 md:col-span-2"
                name="message"
                placeholder={t.form.message}
              />
              <button className="rounded-2xl bg-gold px-5 py-4 font-semibold text-navy md:col-span-2">
                {t.send}
              </button>
            </form>
          </Section>

          <Section id="contact" title={t.contact}>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
              {content.contacts.map((contact) => (
                <Link
                  key={contact.label}
                  href={contact.href || "#"}
                  className="glass rounded-[24px] p-5 no-underline"
                >
                  <span className="text-sm font-semibold uppercase tracking-[0.18em] text-bronze">
                    {contact.label}
                  </span>
                  <strong className="mt-2 block text-base leading-6">
                    {contact.value}
                  </strong>
                </Link>
              ))}
            </div>
            <div className="glass mt-4 rounded-[24px] p-5">
              <h3 className="font-display text-xl font-semibold">{t.hours}</h3>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {content.hours.map((hour) => (
                  <div
                    key={hour.day}
                    className="flex items-center justify-between rounded-2xl border border-navy/10 bg-white/40 px-4 py-3 dark:bg-white/5"
                  >
                    <span>{hour.day}</span>
                    <strong>{hour.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </Section>
        </main>

        <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-2">
          <Link
            href={whatsapp?.href || "#"}
            target="_blank"
            rel="noreferrer"
            className="grid h-12 w-12 place-items-center rounded-full bg-gold text-navy no-underline shadow-premium"
          >
            <FaWhatsapp />
          </Link>
          <Link
            href={phone?.href || "#"}
            target="_blank"
            rel="noreferrer"
            className="grid h-12 w-12 place-items-center rounded-full bg-gold text-navy no-underline shadow-premium"
          >
            <FaPhoneAlt />
          </Link>
          <a
            href="#top"
            className="grid h-12 w-12 place-items-center rounded-full bg-gold text-navy no-underline shadow-premium"
          >
            <FaArrowUp />
          </a>
        </div>

        <footer className="mx-auto w-[min(1120px,calc(100%-28px))] py-10">
          <div className="flex flex-wrap gap-3">
            {content.socials.map((social) => {
              const Icon =
                socialIcons[social.platform as keyof typeof socialIcons];
              return (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="glass flex h-11 w-11 items-center justify-center rounded-2xl no-underline"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
          <p className="mt-5 text-sm text-navy/60 dark:text-white/60">
            © 2026 Aimene Connect. Built for fast QR and NFC sharing.
          </p>
        </footer>
      </div>
    </div>
  );
}

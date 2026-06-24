export type SiteContent = {
  name: string;
  subtitle: string;
  heroImage: string;
  socials: { platform: string; href: string }[];
  contacts: { type: string; label: string; value: string; href: string }[];
  hours: { day: string; value: string }[];
};

export const siteContent: SiteContent = {
  name: "Aimene Tourisme",
  subtitle: "Your trusted travel partner.",
  heroImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
  socials: [
    { platform: "facebook", href: "https://www.facebook.com/aimene.tourisme" },
    { platform: "instagram", href: "https://www.instagram.com/aimene_bahri/" },
    { platform: "tiktok", href: "https://www.tiktok.com/@aimene_tourisme" },
    { platform: "youtube", href: "https://www.youtube.com/@aimene-tourisme" }
  ],
  
  contacts: [
    { type: "phone", label: "Call", value: "0556002768", href: "tel:+213556002768" },
    { type: "whatsapp", label: "WhatsApp", value: "0556002768", href: "https://wa.me/213556002768" },
    { type: "email", label: "Email", value: "aimenetourisme@gmail.com", href: "mailto:aimenetourisme@gmail.com" },
    { type: "address", label: "Office Address", value: "Noui Travel Oran, Bahi Amar, Es Senia, Oran", href: "https://maps.app.goo.gl/swz1uJ15x1U3JDMGA" },
    { type: "map", label: "Google Maps", value: "Open location", href: "https://maps.app.goo.gl/swz1uJ15x1U3JDMGA" }
  ],
  hours: [
    { day: "Saturday", value: "09:00 - 18:00" },
    { day: "Sunday", value: "09:00 - 18:00" },
    { day: "Monday", value: "09:00 - 18:00" },
    { day: "Tuesday", value: "09:00 - 18:00" },
    { day: "Wednesday", value: "09:00 - 18:00" },
    { day: "Thursday", value: "09:00 - 18:00" },
    { day: "Friday", value: "Closed" }
  ]
};

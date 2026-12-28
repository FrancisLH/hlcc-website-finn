/**
 * Club details that change over time. Everything a volunteer needs to edit
 * lives here or in src/dictionaries.
 */
export const site = {
  name: "Hanoi Lucky Chess Club",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  zaloGroupUrl: "https://zalo.me/g/owpzpk136",
  facebookGroupUrl: "https://www.facebook.com/share/g/1C1m9d7TmJ/",

  venue: {
    name: "Horizon Coffee",
    area: "Phùng Khoang, Hà Đông, Hà Nội",
    mapUrl: "https://maps.app.goo.gl/aQdHKXbR5KqGRZ9v6",
  },

  hosts: [
    {
      id: "francis",
      name: "Francis Lloyd Holland",
      email: "francislholland@gmail.com",
      // International format without "+". Empty hides the call, WhatsApp and
      // Zalo buttons.
      phone: "84333009587",
    },
    {
      id: "hai",
      name: "Duong Hai",
      email: "siegfried.duong@gmail.com",
      phone: "",
    },
  ],
} as const;

/** Google Maps embed pinned to the café, with labels in the page's language. */
export const mapEmbedUrl = (lang: string) =>
  `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3725.1412136480885!2d105.78998237622996!3d20.986975789210604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ad0068fb4277%3A0x304c1a8711f2fe1a!2sHorizon%20Coffee%20-%20Ph%C3%B9ng%20Khoang!5e0!3m2!1s${lang}!2s!4v1767537636625!5m2!1s${lang}!2s`;

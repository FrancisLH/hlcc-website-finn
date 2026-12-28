/**
 * Club details that change over time. Everything a volunteer needs to edit
 * lives here or in src/dictionaries.
 */
export const site = {
  name: "Hanoi Lucky Chess Club",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  // TODO(club): paste the real invite links. While a link is empty the button
  // falls back to something that still works (see groupLinks below).
  zaloGroupUrl: "",
  facebookGroupUrl: "",

  venue: {
    name: "Horizon Coffee",
    area: "Phùng Khoang, Hà Nội",
    query: "Horizon Coffee - Relax & Working, Phùng Khoang, Hà Nội",
  },

  hosts: [
    {
      id: "francis",
      name: "Francis Lloyd Holland",
      email: "francislholland@gmail.com",
      // TODO(club): international format without "+", e.g. "84901234567".
      // The call, WhatsApp and Zalo buttons appear once this is filled in.
      phone: "",
    },
    {
      id: "hai",
      name: "Duong Hai",
      email: "siegfried.duong@gmail.com",
      phone: "",
    },
  ],
} as const;

export const groupLinks = {
  zalo:
    site.zaloGroupUrl ||
    `mailto:${site.hosts[0].email}?subject=${encodeURIComponent("Zalo group invite, please")}`,
  facebook:
    site.facebookGroupUrl ||
    `https://www.facebook.com/search/groups/?q=${encodeURIComponent(site.name)}`,
};

const q = encodeURIComponent(site.venue.query);
export const mapLinks = {
  open: `https://www.google.com/maps/search/?api=1&query=${q}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
  embed: (lang: string) =>
    `https://www.google.com/maps?q=${q}&z=16&hl=${lang}&output=embed`,
};

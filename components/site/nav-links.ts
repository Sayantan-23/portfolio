// The site's sections, shared by the header nav and the phone menu. `optional` links hide first on narrow headers;
// `page` marks a separate page (a Next.js Link with aria-current). Hash links are plain anchors that scroll natively.
export const navLinks: { label: string; href: string; optional?: boolean; page?: "work" }[] = [
  { label: "About", href: "/#about", optional: true },
  { label: "Experience", href: "/#experience", optional: true },
  { label: "Toolkit", href: "/#toolkit", optional: true },
  { label: "Work", href: "/work", page: "work" },
  { label: "Contact", href: "#contact" },
];

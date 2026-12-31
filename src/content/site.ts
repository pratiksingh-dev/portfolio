/**
 * Site-wide details: identity, contact, navigation and SEO.
 */
export const site = {
  name: "Pratik Singh",
  url: "https://portfolio-lovat-six-58.vercel.app",
  location: "Bengaluru, India",
  focus: ["Product", "Research", "Building"],
  email: "pratiksingh00580@gmail.com",
  linkedin: "https://www.linkedin.com/in/pratik-singh-559880253",
  github: "https://github.com/pratiksingh-dev",

  /**
   * Professional photo. Put the file in /public/images and set the path,
   * e.g. "/images/pratik.jpg". While null, a clearly marked placeholder shows.
   */
  photo: null as null | { src: string; alt: string; width: number; height: number },
  /** Optional second, more casual photo for the About section. */
  aboutPhoto: null as null | { src: string; alt: string; width: number; height: number },

  hero: {
    headline: "I turn insights into products people use.",
    intro:
      "I'm Pratik — a product-minded builder interested in understanding people, solving meaningful problems and turning ideas into useful products.",
  },

  description:
    "Pratik Singh is a product-minded builder in Bengaluru working across user research, product discovery and execution. Selected work, journey and experiments.",

  footer: {
    line: "Have a problem worth exploring? Let's talk.",
  },
} as const;

/** Top-level pages, in nav order. */
export const nav = [
  { href: "/work", label: "Work" },
  { href: "/journey", label: "Journey" },
  { href: "/experiments", label: "Experiments" },
  { href: "/thinking", label: "Thinking" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** The four-step loop shown in the hero. */
export const process = [
  { label: "Observe", detail: "Interviews, funnels and feedback: what is actually happening." },
  { label: "Understand", detail: "Find the why behind the numbers, and frame the real problem." },
  { label: "Build", detail: "Ship the smallest change that tests the idea." },
  { label: "Measure", detail: "Read the result honestly, then decide what comes next." },
] as const;

export type Service = { id: string; title: string; description: string; icon: string };
export type Testimonial = { id: string; name: string; role: string; quote: string };
export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  published: boolean;
  date: string; // ISO date
};

export type Content = {
  settings: {
    siteName: string;
    tagline: string;
    accentColor: string;
    footerText: string;
  };
  hero: {
    heading: string;
    subheading: string;
    ctaText: string;
    ctaLink: string;
  };
  about: { heading: string; body: string };
  services: { heading: string; items: Service[] };
  testimonials: { heading: string; items: Testimonial[] };
  contact: { heading: string; email: string; phone: string; address: string };
  posts: Post[];
};

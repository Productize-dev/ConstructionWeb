export type ProjectCategory = "Residential" | "Development" | "Commercial";

export type Project = {
  src: string;
  name: string;
  place: string;
  category: ProjectCategory;
  href?: string;
};

export const projects: Project[] = [
  {
    src: "/images/maple/01.jpg",
    name: "1348 Maple Chase Lane",
    place: "Brookberry Farm",
    category: "Residential",
    href: "/portfolio/1348-maple",
  },
  {
    src: "/images/hidden-woods/223/01.jpg",
    name: "Hidden Woods Village",
    place: "Timber Hill Court",
    category: "Development",
    href: "/portfolio/hidden-woods",
  },
  {
    src: "/images/hero-house.jpg",
    name: "Custom farmhouse",
    place: "Winston-Salem, NC",
    category: "Residential",
  },
  {
    src: "/images/portfolio-1.jpg",
    name: "3990 Huddington Court",
    place: "Winston-Salem, NC",
    category: "Residential",
  },
  {
    src: "/images/portfolio-2.jpg",
    name: "4614 Postbridge Lane",
    place: "Grandover Resort",
    category: "Residential",
  },
  {
    src: "/images/portfolio-3.jpg",
    name: "610 Sun Meadows Drive",
    place: "Winston-Salem, NC",
    category: "Residential",
  },
  {
    src: "/images/portfolio-4.jpg",
    name: "Fairway Run Drive",
    place: "Clemmons, NC",
    category: "Residential",
  },
  {
    src: "/images/portfolio-5.jpg",
    name: "Fairway Run Drive",
    place: "Clemmons, NC",
    category: "Residential",
  },
  {
    src: "/images/portfolio-6.jpg",
    name: "Fairway Run Drive",
    place: "Clemmons, NC",
    category: "Residential",
  },
  {
    src: "/images/residential-2.jpg",
    name: "Craftsman residence",
    place: "Piedmont Triad, NC",
    category: "Residential",
  },
  {
    src: "/images/kitchen.jpg",
    name: "Kitchen finish",
    place: "Winston-Salem, NC",
    category: "Residential",
  },
  {
    src: "/images/residential-1.jpg",
    name: "Community home",
    place: "Hidden Woods Village",
    category: "Development",
    href: "/portfolio/hidden-woods",
  },
  {
    src: "/images/hero-hidden-woods.jpg",
    name: "Site work",
    place: "Hidden Woods Village",
    category: "Development",
    href: "/portfolio/hidden-woods",
  },
  {
    src: "/images/commercial-dental.jpg",
    name: "Dental office",
    place: "Piedmont Triad, NC",
    category: "Commercial",
  },
  {
    src: "/images/residence-front.jpg",
    name: "Front elevation",
    place: "Piedmont Triad, NC",
    category: "Residential",
  },
  {
    src: "/images/residence-side.jpg",
    name: "Side elevation",
    place: "Piedmont Triad, NC",
    category: "Residential",
  },
  {
    src: "/images/residence-rear.jpg",
    name: "Rear elevation",
    place: "Piedmont Triad, NC",
    category: "Residential",
  },
  {
    src: "/images/living-01.jpg",
    name: "Living room",
    place: "Piedmont Triad, NC",
    category: "Residential",
  },
  {
    src: "/images/living-02.jpg",
    name: "Living room",
    place: "Piedmont Triad, NC",
    category: "Residential",
  },
];

export const featuredProjects = projects.filter(
  (project) => project.src.startsWith("/images/portfolio-")
);

/** Named communities shown on the Communities service page */
export const communities = [
  {
    name: "Hidden Woods Village",
    place: "Timber Hill Court, Rural Hall / Piedmont Triad",
    note: "Finished homes at 211, 223, 224, and 229 Timber Hill Court, with construction videos and photography.",
    href: "/portfolio/hidden-woods",
    src: "/images/hidden-woods/223/01.jpg",
  },
  {
    name: "Brookberry Farm",
    place: "Winston-Salem, NC",
    note: "Custom and luxury homes including 1348 Maple Chase Lane.",
    href: "/portfolio/1348-maple",
    src: "/images/maple/01.jpg",
  },
  {
    name: "Fairway Run Drive",
    place: "Clemmons, NC",
    note: "Multiple completed single-family homes along Fairway Run Drive.",
    href: "/portfolio",
    src: "/images/portfolio-4.jpg",
  },
  {
    name: "Grandover Resort",
    place: "4614 Postbridge Lane",
    note: "Custom residence in the Grandover community.",
    href: "/portfolio",
    src: "/images/portfolio-2.jpg",
  },
] as const;

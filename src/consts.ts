import type { Metadata, Site, Socials } from "@types";

export const SITE: Site = {
  TITLE: "Jeff Camacho",
  DESCRIPTION: "Personal writing space of Jeff Camacho. All ideas are both complete and incomplete.",
  EMAIL: "jeff@jeffcamacho.com",
  NUM_POSTS_ON_HOMEPAGE: 5,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
};

// Size in pixels of the pictures shown when a page is shared (see lib/shareCard.ts)
export const SHARE_CARD = { WIDTH: 1200, HEIGHT: 630 };

export const HOME: Metadata = {
  TITLE: "Jeff Camacho | Agile Execution Lead",
  DESCRIPTION: "Agile Execution Lead at Leidos in San Antonio, Texas. I write about agile delivery, project management, and helping teams work better.",
};

export const WORK = {
  TITLE: "Work Experience",
  DESCRIPTION: "My professional journey and work experience",
};

export const EDUCATION = {
  TITLE: "Education & Certifications",
  DESCRIPTION: "My academic background and professional certifications",
};

export const BLOG: Metadata = {
  TITLE: "Blog",
  DESCRIPTION: "A collection of articles on topics I am passionate about.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "A collection of my projects with links to repositories and live demos.",
};

export const SOCIALS: Socials = [
  
  {
    NAME: "GitHub",
    HREF: "https://github.com/jeff-mos-def",
  },
  {
    NAME: "LinkedIn",
    HREF: "https://www.linkedin.com/in/jeff-camacho",
  },
  {
    NAME: "Bluesky",
    HREF: "https://bsky.app/profile/jeffcamacho.com",
  },
  {
    NAME: "Calendar",
    HREF: "https://calendar.app.google/DqgxFfQ3eRry7Dxk6",
  },
];


import fs from "node:fs";
import path from "node:path";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { CursorGlow } from "@/components/cursor-glow";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { IntroOverlay } from "@/components/intro-overlay";
import { Navbar } from "@/components/navbar";
import { Projects } from "@/components/projects";
import { ScrollProgress } from "@/components/scroll-progress";
import { Skills } from "@/components/skills";
import {
  contactInfo,
  education,
  experience,
  navLinks,
  profile,
  projects,
  skills,
  socialLinks,
} from "@/data/portfolio";

/**
 * Only pass local `/assets/...` image paths that exist in `public/` so missing
 * optional screenshots render the gradient placeholder without 404 errors.
 */
function resolveProjectImages() {
  const publicDir = path.join(process.cwd(), "public");
  return projects.map((project) => {
    if (!project.imageUrl.startsWith("/")) return project;
    const filePath = path.join(publicDir, project.imageUrl.replace(/^\/+/, ""));
    return fs.existsSync(filePath) ? project : { ...project, imageUrl: "" };
  });
}

export default function HomePage() {
  const resolvedProjects = resolveProjectImages();

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <IntroOverlay initials={profile.initials} />
      <ScrollProgress />
      <CursorGlow />

      <Navbar
        links={navLinks}
        brandName={profile.name}
        brandInitials={profile.initials}
      />

      <main>
        <Hero profile={profile} socialLinks={socialLinks} />

        <About profile={profile} education={education} />

        <Skills skills={skills} />

        <Projects projects={resolvedProjects} />

        <Experience experience={experience} />

        <Contact contact={contactInfo} socialLinks={socialLinks} />
      </main>

      <Footer
        profile={profile}
        navLinks={navLinks}
        socialLinks={socialLinks}
      />
    </div>
  );
}

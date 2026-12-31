import type { Metadata } from "next";
import { WorkList } from "@/components/WorkList";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  const projects = getProjects();
  return (
    <main className="page">
      <h1>Work</h1>
      <p>{projects.length} projects, grouped by the question each one answers. Every project has its own creature.</p>
      <WorkList projects={projects} />
    </main>
  );
}

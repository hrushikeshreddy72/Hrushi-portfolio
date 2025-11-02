
import React from "react";
import ProjectCard from "./ProjectCard";
import projectsData from "../data/projectsData";

export default function ProjectsList() {

  return (
    <section className="py-12">
      <h2 className="text-3xl font-bold mb-6 text-center text-primary-600">
        Personal Projects
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

import React from "react";
import Projects from "../containers/projects/Projects";
import StartupProject from "../containers/StartupProjects/StartupProject";

export default function ProjectsPage() {
  return (
    <>
      <Projects />
      <StartupProject />
    </>
  );
}

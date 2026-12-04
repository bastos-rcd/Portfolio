import { useEffect } from "react";

import { Profile } from "@/components/profile/profile";
import { Projects } from "@/components/projects/projects";

import { useResource } from "@/hooks/use-resource";

import { fetchContactLinks, fetchProfile, fetchProjects } from "@/lib/api";

export default function App() {
  const profile = useResource(fetchProfile);
  const links = useResource(fetchContactLinks);
  const projects = useResource(fetchProjects);

  useEffect(() => {
    if (profile.data) {
      document.title = `${profile.data.name} | Portfolio`;
    }
  }, [profile.data]);

  return (
    <div className="relative min-h-dvh">
      <div className="relative mx-auto grid max-w-6xl gap-10 p-10 lg:grid-cols-[5fr_6fr]">
        <header className="lg:sticky lg:top-10 lg:self-start">
          {profile.data && links.data && (
            <Profile profile={profile.data} links={links.data ?? []} />
          )}
        </header>

        <Projects
          projects={projects.data ?? []}
          loading={projects.loading}
          error={projects.error}
        />
      </div>
    </div>
  );
}

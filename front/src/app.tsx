import { useEffect } from "react";

import { useResource } from "@/hooks/use-resource";

import { fetchContactLinks, fetchProfile, fetchProjects } from "@/lib/api";
import { Profile } from "./components/profile/profile";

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
      {/* <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(50rem_30rem_at_0%_0%,rgba(255,184,41,0.07),transparent)]"
      /> */}

      <div className="relative mx-auto grid max-w-6xl gap-10 p-10">
        <header className="lg:sticky lg:top-0 lg:self-start">
          {profile.data && links.data && (
            <Profile profile={profile.data} links={links.data ?? []} />
          )}
        </header>

        {/* <main className="lg:py-16">
          <Projects
            projects={projects.data ?? []}
            loading={projects.loading}
            error={projects.error}
            onRetry={projects.retry}
          />
        </main> */}
      </div>
    </div>
  );
}

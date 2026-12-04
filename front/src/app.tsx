import { useResource } from "@/hooks/use-resource";

import { fetchContactLinks, fetchProfile, fetchProjects } from "@/lib/api";
import { useEffect } from "react";

export default function App() {
  const profile = useResource(fetchProfile);
  const contactLinks = useResource(fetchContactLinks);
  const projects = useResource(fetchProjects);

  useEffect(() => {
    if (profile.data) {
      document.title = `${profile.data.name} | Portfolio`;
    }
  }, [profile.data]);

  return (
    <>
      <pre>{JSON.stringify(profile.data, null, 2)}</pre>
      <pre>{JSON.stringify(contactLinks.data, null, 2)}</pre>
      <pre>{JSON.stringify(projects.data, null, 2)}</pre>
    </>
  );
}

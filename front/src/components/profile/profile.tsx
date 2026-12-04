import ContactLink from "@/components/profile/contact-link";

import type {
  Profile as ProfileData,
  ContactLink as ContactLinkData,
} from "@/lib/types";

interface Props {
  profile: ProfileData;
  links: ContactLinkData[];
}

export function Profile({ profile, links }: Props) {
  return (
    <div className="flex flex-col gap-10">
      <div className="space-y-6">
        <div className="size-40 overflow-hidden rounded-4xl bg-accent">
          {profile.avatarUrl && (
            <img src={profile.avatarUrl} className="size-full object-cover" />
          )}
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-bold sm:text-6xl">{profile.name}</h1>

          <p className="text-lg font-medium text-accent sm:text-xl">
            {profile.job}
          </p>
        </div>

        <p className="max-w-md text-secondary">{profile.about}</p>
      </div>

      <div className="flex flex-wrap gap-4">
        {links.map((link) => (
          <ContactLink key={link.id} link={link} />
        ))}
      </div>
    </div>
  );
}

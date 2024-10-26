import { BlurFade } from "../../magicui/blur-fade";
import { DotPattern } from "../../magicui/dot-pattern";
import { UserAvatarComponent } from "./components/UserProfileComponent";
import UserProfiles from "./user-profile-constants";

export function UserProfileSection() {
  return (
    <section className="relative py-20 bg-black-900 overflow-hidden">
      <div className="absolute inset-0 opacity-50">
        <DotPattern
          width={32}
          height={32}
          cx={1}
          cy={1}
          cr={1}
          className="text-indigo-500/25"
        />
      </div>
      <div className="relative container">
        <h1 className="text-5xl font-bold text-center text-white mb-4">
          The Dashboard for Everyone
        </h1>
        <h2 className="text-xl text-center text-slate-400 mb-20">
          {`We want to cater to your needs, we're in this together`}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {UserProfiles.map((profile, index) => (
            <BlurFade key={index} delay={index * 0.2} inView>
              <UserAvatarComponent
                name={profile.name}
                title={profile.title}
                description={profile.description}
                imageUrl={profile.imageUrl}
              />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

import { UserAvatarComponent } from "./components/UserAvatarComponent";

const avatarUrls = [
  "https://avatars.githubusercontent.com/u/16860528",
  "https://avatars.githubusercontent.com/u/20110627",
  "https://avatars.githubusercontent.com/u/106103625",
  "https://avatars.githubusercontent.com/u/59228569",
];
export function UserBestFitSection() {
  return (
    <div className="bg-black py-16">
      <h2 className="text-center text-3xl font-bold text-white mb-12">
        Who it Fits Best?
      </h2>
      <div className="flex justify-center space-x-60">
        <UserAvatarComponent />
        <UserAvatarComponent />
        <UserAvatarComponent />
      </div>
    </div>
  );
}

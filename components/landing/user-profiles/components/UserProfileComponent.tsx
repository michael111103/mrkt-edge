export function UserAvatarComponent({
  name,
  title,
  description,
  imageUrl,
}: {
  name: string;
  title: string;
  description: string;
  imageUrl: string;
}) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-white/10 backdrop-filter rounded-3xl p-6 w-80 h-[350px] text-white shadow-lg border border-white/20 flex flex-col justify-between">
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full mb-4 border-1 border-white/50 overflow-hidden shadow-inner">
            <img
              alt="User avatar"
              src={imageUrl}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <h2 className="text-2xl font-bold text-white mb-1">{name}</h2>
          <p className="text-sm font-bold text-indigo-500 mb-7">{title}</p>
          <div className="w-full h-0.5 bg-white mb-6"></div>
          <p className="text-center text-s text-white/90 flex-grow italic">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

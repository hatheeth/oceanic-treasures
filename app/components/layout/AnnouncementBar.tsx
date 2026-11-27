interface AnnouncementBarProps {
  message?: string;
}

export default function AnnouncementBar({ 
  message = "A little closer to the coast. Discover sea-inspired pieces for your home." 
}: AnnouncementBarProps) {
  return (
    <div className="hidden md:block w-full bg-[#173F40] text-white text-sm py-2 px-4 text-center tracking-wide text-[#F9F7F2]">
      {message}
    </div>
  );
}
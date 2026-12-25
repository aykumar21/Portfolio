import Image from "next/image";
import { profile } from "@/data/portfolio";

export function Portrait() {
  return (
    <div className="relative w-full max-w-sm lg:max-w-none">
      <div className="corner-brackets absolute -inset-3" aria-hidden />
      <div className="relative aspect-square overflow-hidden rounded-lg border border-signal-cyan/30 bg-industrial-900">
        <Image
          src={profile.photo}
          alt={`${profile.name} ${profile.chineseName}`}
          fill
          preload
          sizes="(min-width: 1024px) 356px, (min-width: 768px) 236px, 384px"
          className="object-cover"
        />
        <div className="portrait-scan absolute inset-x-0 top-0 h-1/3" />
      </div>
    </div>
  );
}

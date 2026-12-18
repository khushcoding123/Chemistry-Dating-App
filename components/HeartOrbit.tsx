import { Heart } from "lucide-react";

export function HeartOrbit() {
  return (
    <svg className="heartorbit" viewBox="0 0 300 180" aria-hidden="true">
      <path d="M150 164C120 143 46 92 50 45 54 3 110 6 150 45 188 5 245 4 251 44 259 91 181 144 150 164Z" />
      <ellipse cx="150" cy="85" rx="137" ry="21" transform="rotate(-14 150 85)" opacity=".5" />
      <ellipse cx="150" cy="85" rx="111" ry="19" transform="rotate(38 150 85)" opacity=".28" />
      <circle cx="19" cy="118" r="6" fill="currentColor" />
      <circle cx="281" cy="52" r="5" fill="currentColor" />
      <Heart x="128" y="64" width="44" height="44" fill="currentColor" />
    </svg>
  );
}

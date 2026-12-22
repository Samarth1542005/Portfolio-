import Stamp from "./Stamp";
import Image from "next/image";
import { profile } from "@/data/profile";

// Trace the silhouette of the profile photo at its original 1080 × 1456 size.
// The uneven bottom edge is the paper tear across the collage.
const contour =
  "M1 1067 L83 1035 173 1000 268 966 Q318 926 351 880 L351 838 Q319 787 308 734 Q273 742 257 697 Q239 650 248 598 Q237 531 272 546 L251 483 229 424 221 384 227 339 244 303 260 277 265 272 288 242 310 227 323 209 372 183 399 164 457 148 503 143 496 136 539 144 571 145 612 155 658 170 689 185 698 192 730 210 780 254 796 285 810 307 821 340 818 351 824 371 811 421 778 536 Q812 520 800 574 Q826 650 790 702 Q765 744 739 721 L715 803 721 872 Q772 941 815 963 L914 996 991 1025 1079 1056 1079 1196 1024 1191 998 1200 935 1194 912 1202 855 1194 784 1203 761 1198 718 1210 642 1207 593 1218 546 1210 513 1216 446 1207 403 1212 329 1201 256 1213 226 1205 153 1216 123 1206 56 1215 1 1210Z";

export default function Art() {
  return (
    <figure className="collage">
      <div className="sun" />
      <div className="scrap" aria-hidden="true" />
      <Stamp />
      <Image
        className="fort"
        src="/pune.webp"
        width={2172}
        height={724}
        sizes="(max-width: 760px) 94vw, 56vw"
        alt=""
        loading="eager"
        fetchPriority="high"
      />
      <svg
        className="cutout"
        viewBox="0 64 1080 1168"
        role="img"
        aria-label={profile.fullName + " in a collage of Pune"}
      >
        <defs>
          <clipPath id="profile-cut">
            <path d={contour} />
          </clipPath>
          <pattern
            id="print"
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(30)"
          >
            <circle cx="3.5" cy="3.5" r="1.9" fill="#17140f" />
          </pattern>
        </defs>
        <path
          d={contour}
          fill="var(--bg)"
          stroke="var(--bg)"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <g clipPath="url(#profile-cut)">
          <image href="/samarth.webp" width="1080" height="1456" />
          <rect width="1080" height="1456" fill="url(#print)" opacity=".27" />
        </g>
      </svg>
      <svg
        aria-hidden="true"
        className="marks"
        viewBox="0 0 600 540"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M122 107l-33 -16m41 1L112 63m32 23-3-23"
          stroke="var(--accent)"
          strokeWidth="3.5"
        />
        <path
          d="M464 135q9-7 21 5 4-15 20-15m-38-15q8-6 15 0 4-11 13-12m12 65q9-5 17 4 6-9 16-8"
          strokeWidth="2.5"
        />
        <path d="M543 462q41-20 35-63m-9 15 9-17 9 15" />
      </svg>
      <div className="ticket" aria-hidden="true">
        <small>ADMIT ONE</small>
        <strong>PICT</strong>
        <span>2023 — 2027</span>
      </div>
      <span className="washi" aria-hidden="true" />
      <figcaption>{profile.location}</figcaption>
    </figure>
  );
}

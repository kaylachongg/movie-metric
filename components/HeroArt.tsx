import { Scene, SceneColors } from "./Scene";

/**
 * Original artwork: the projector from the Movie Metric logo, with a panorama
 * of movie genres inside its beam. The outline follows the logo, on the logo's
 * own 1932 x 1932 grid.
 */

export function HeroArt() {
  return (
    <svg
      viewBox="60 175 1832 1622"
      role="img"
      aria-label="A film projector whose beam shows a city, a giant monster, a ringed planet, a haunted house and a sailing ship"
      className="mx-auto w-full max-w-xl"
    >
      <defs>
        <clipPath id="beam">
          <path d="M470 1333L885 480A524 524 0 1 1 1475 1227L567 1458z" />
        </clipPath>
        <SceneColors />
        <linearGradient
          id="lamp"
          gradientUnits="userSpaceOnUse"
          x1="518"
          y1="1395"
          x2="900"
          y2="1100"
        >
          <stop offset="0" stopColor="#fff3d6" />
          <stop offset="1" stopColor="#fff3d6" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g clipPath="url(#beam)">
        <Scene />

        {/* Lamp light, brightest at the lens. */}
        <path d="M440 1335L810 580 1270 1310 567 1490z" fill="url(#lamp)" />
      </g>

      {/* The projector from the logo, in the page's own ink. */}
      <g fill="currentColor">
        <path d="M443 1300L591 1488 505 1556 710 1641 681 1708 440 1608 435 1612 481 1779H406L373 1661 295 1722 263 1681 195 1691 152 1637 178 1572 146 1533 276 1430 260 1410 283 1393 299 1413z" />
        <path
          fillRule="evenodd"
          d="M198 1188a120 120 0 1 0 0 240 120 120 0 1 0 0-240zM209 1198a21 21 0 1 1 0 42 21 21 0 1 1 0-42zM142 1216a21 21 0 1 1 0 42 21 21 0 1 1 0-42zM269 1231a21 21 0 1 1 0 42 21 21 0 1 1 0-42zM109 1276a21 21 0 1 1 0 42 21 21 0 1 1 0-42zM288 1297a21 21 0 1 1 0 42 21 21 0 1 1 0-42zM127 1342a21 21 0 1 1 0 42 21 21 0 1 1 0-42zM187 1376a21 21 0 1 1 0 42 21 21 0 1 1 0-42z"
        />
      </g>
    </svg>
  );
}

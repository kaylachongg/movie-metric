/**
 * Original artwork: the projector from the Movie Metric logo, with a panorama
 * of movie genres inside its beam. The outline follows the logo, on the logo's
 * own 1932 x 1932 grid. Nothing here comes from a real film.
 */

const HORIZON = 905;

/** Left edge, height and width of each tower, standing on the horizon. */
const TOWERS = [
  [838, 130, 58],
  [900, 250, 56],
  [962, 150, 62],
  [1030, 215, 54],
  [1090, 170, 60],
  [1156, 130, 56],
];

const STARS = [
  [1010, 330, 4],
  [1085, 270, 3],
  [1180, 235, 5],
  [1290, 300, 3],
  [1240, 420, 4],
  [1360, 235, 3],
  [1390, 385, 3],
  [1745, 520, 4],
  [1790, 610, 3],
  [945, 450, 3],
  [1130, 460, 3],
];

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
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f2c48" />
          <stop offset=".45" stopColor="#2b6f86" />
          <stop offset=".8" stopColor="#f4b183" />
          <stop offset="1" stopColor="#ee5d4a" />
        </linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9414a" />
          <stop offset="1" stopColor="#3d1435" />
        </linearGradient>
        <linearGradient id="planet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd9a8" />
          <stop offset="1" stopColor="#e06a52" />
        </linearGradient>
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
        <rect x="400" y="180" width="1500" height="730" fill="url(#sky)" />
        <g fill="#fff3d6">
          {STARS.map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} />
          ))}
        </g>

        {/* Science fiction: a ringed planet and a rocket. */}
        <g transform="translate(1530 440) rotate(-18) scale(.8) translate(-1570 -455)">
          <path
            d="M1330 455a240 58 0 0 1 480 0"
            fill="none"
            stroke="#f7d9b0"
            strokeWidth="20"
          />
          <circle cx="1570" cy="455" r="150" fill="url(#planet)" />
          <path
            d="M1570 305a150 150 0 0 1 0 300 210 210 0 0 0 0-300z"
            fill="#a63c48"
            opacity=".55"
          />
          <path
            d="M1330 455a240 58 0 0 0 480 0"
            fill="none"
            stroke="#fff0d2"
            strokeWidth="20"
          />
        </g>
        <path
          d="M1060 520C1080 460 1110 410 1152 366l18 20C1130 425 1095 470 1060 520z"
          fill="#fff3d6"
          opacity=".7"
        />
        <g transform="translate(1185 350) rotate(48)">
          <path d="M-18 22l-20 34 22-6zM18 22l20 34-22-6z" fill="#ee5d4a" />
          <path d="M0-62c26 26 28 70 16 112h-32C-28 8-26-36 0-62z" fill="#fff3d6" />
          <path d="M0-62c26 26 28 70 16 112H4C16 8 14-36 0-62z" fill="#d9a583" />
          <circle cy="-6" r="9" fill="#12324f" />
        </g>

        {/* The sun, low on the horizon. */}
        <circle cx="1345" cy="880" r="150" fill="#ffe3a3" />

        {/* Monster movie: a giant lizard wading behind the city. */}
        <g transform="translate(60 -160) scale(1 1.17)">
          <path
            d="M925 910c-10-90 2-150 40-200 24-32 34-62 32-96-2-38 22-66 62-70 40-3 78 10 104 30 10 8 8 20-4 24l-52 10 44 12c10 4 8 16-2 18-30 8-58 10-78 6 2 40 14 62 36 86l54-18c14-4 24 12 12 22l-54 40c22 44 30 88 28 136z"
            fill="#25504f"
          />
          <path
            d="M925 910c-10-90 2-150 40-200 24-32 34-62 32-96-1-20 5-37 17-49 2 60-2 110-22 150-26 52-34 110-32 195z"
            fill="#183a3d"
          />
          <path
            d="M1000 590l-38-22 18 44-44 0 28 34-48 14 34 26-50 28 40 14-46 42 46 4z"
            fill="#ee5d4a"
          />
          <circle cx="1074" cy="578" r="8" fill="#ffe3a3" />
        </g>

        {/* Crime and superheroes: the city. */}
        {TOWERS.map(([x, height, width]) => (
          <g key={x}>
            <rect
              x={x}
              y={HORIZON - height}
              width={width}
              height={height}
              fill="#1c2340"
            />
            <rect
              x={x + width - 14}
              y={HORIZON - height}
              width="14"
              height={height}
              fill="#4a2c4b"
            />
            {Array.from({ length: Math.floor(height / 26) - 1 }, (_, row) =>
              [8, 24]
                .filter((offset) => (row * 5 + offset + x) % 3 !== 0)
                .map((offset) => (
                  <rect
                    key={`${row}-${offset}`}
                    x={x + offset}
                    y={HORIZON - height + 16 + row * 26}
                    width="9"
                    height="13"
                    fill="#ffd27a"
                  />
                )),
            )}
          </g>
        ))}
        <path d="M925 655h6v-62h-6z" fill="#1c2340" />

        {/* Horror: a crooked house on a hill. */}
        <path
          d="M1440 910c70-20 90-120 190-140 90-18 170 20 270 60v90z"
          fill="#2a1a38"
        />
        <g fill="#1a1029">
          <path d="M1600 790V660l-14 4 52-74 52 60 -12 2v138z" />
          <path d="M1678 790V694h84v110z" />
          <path d="M1664 700l56-54 58 54z" />
          <path d="M1700 672v-40h16v40z" />
          <path d="M1634 600l4-44 4 44z" />
          <path d="M1822 850c4-60-6-90-34-120l6-4c18 16 26 28 32 44 2-22 10-38 26-52l5 5c-16 20-22 44-20 127z" />
        </g>
        <g fill="#ffd27a">
          <path d="M1626 690v-24a13 13 0 0 1 26 0v24z" />
          <path d="M1696 742v-22h18v22zM1728 742v-22h18v22z" />
          <path d="M1628 790v-34a12 12 0 0 1 24 0v34z" />
        </g>
        <g fill="#1a1029">
          <path d="M1490 660q14-16 24 0 10-16 24 0-14-2-24 14-10-16-24-14z" />
          <path d="M1545 610q10-12 18 0 8-12 18 0-10-2-18 10-8-12-18-10z" />
        </g>

        {/* Adventure: a tall ship crossing the sun's reflection. */}
        <rect x="400" y={HORIZON} width="1500" height="600" fill="url(#sea)" />
        <g fill="#ffd9a0">
          <rect x="1215" y="920" width="260" height="9" rx="4.5" />
          <rect x="1180" y="1082" width="220" height="9" rx="4.5" />
          <rect x="1240" y="1112" width="250" height="9" rx="4.5" />
          <rect x="1210" y="1146" width="130" height="9" rx="4.5" />
          <rect x="1290" y="1178" width="110" height="9" rx="4.5" />
        </g>
        <g>
          <path d="M1262 1030V760M1350 1030V715M1432 1030V780" stroke="#2a1430" strokeWidth="9" />
          <path d="M1226 1000c22-60 22-130 4-190h66c22 64 20 130-4 190z" fill="#fff3d6" />
          <path d="M1306 1000c26-70 26-160 6-240h80c24 80 22 170-6 240z" fill="#fff3d6" />
          <path d="M1398 1000c20-60 20-120 4-176h60c20 60 18 116-4 176z" fill="#fff3d6" />
          <path d="M1270 1000c24-60 26-126 10-190h16c22 64 20 130-4 190zM1364 1000c28-76 28-160 10-240h18c24 80 22 170-6 240zM1442 1000c18-56 20-116 6-176h14c20 60 18 116-4 176z" fill="#e0a88a" />
          <path d="M1350 715l46 14-46 16z" fill="#ee5d4a" />
          <path d="M1170 1008l64 14h230l66-30c-10 50-36 82-70 88h-214c-40-8-64-36-76-72z" fill="#2a1430" />
          <path d="M1190 1040h318l-10 14h-300z" fill="#ee5d4a" />
        </g>
        <path
          d="M860 1010q40-24 80 0t80 0 80 0M900 1130q36-20 72 0t72 0 72 0M1480 1130q30-18 60 0t60 0M1580 1030q30-18 60 0t60 0 60 0"
          fill="none"
          stroke="#f08a6c"
          strokeWidth="8"
          strokeLinecap="round"
        />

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

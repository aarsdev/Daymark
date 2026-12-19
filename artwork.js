const ART = (() => {
  const svg = (view, body, fit = "xMidYMid slice") => `
    <svg viewBox="${view}"
         xmlns="http://www.w3.org/2000/svg"
         preserveAspectRatio="${fit}"
         aria-hidden="true">
      ${body}
    </svg>
  `;

  function star(x, y, size = 5, color = "#fff") {
    return `
      <path
        d="M${x} ${y - size}
           q0 ${size} ${size} ${size}
           q-${size} 0 -${size} ${size}
           q0 -${size} -${size} -${size}
           q${size} 0 ${size} -${size}"
        fill="${color}"/>
    `;
  }

  function sky(seed, count, width, height, offset = 0) {
    let current = seed;

    const random = () => {
      current = (current * 16807) % 2147483647;
      return current / 2147483647;
    };

    return Array.from({ length: count }, () => {
      const x = offset + random() * (width - offset);
      const y = random() * height;

      return `
        <circle cx="${x}" cy="${y}"
          r="${.5 + random() * 1.2}"
          fill="#fff" opacity="${.4 + random() * .6}"/>
      `;
    }).join("");
  }

  function pine(x, y, size, color) {
    return `
      <g transform="translate(${x} ${y}) scale(${size})"
         fill="${color}">
        <path d="M0 0L-8 17H-4L-13 30H-7L-16 44
                 H16L7 30H13L4 17H8Z"/>
        <rect x="-2" y="41" width="4" height="10"/>
      </g>
    `;
  }

  const hero = svg("0 0 810 340", `
    <defs>
      <linearGradient id="heroSky" x1="0" x2="1"
                      y1=".6" y2=".1">
        <stop stop-color="#e6e3ff"/>
        <stop offset=".43" stop-color="#e6e3ff"/>
        <stop offset="1" stop-color="#a7a1eb"/>
      </linearGradient>

      <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#fff4d7"/>
        <stop offset="1" stop-color="#ffbd90"/>
      </linearGradient>
    </defs>

    <rect width="810" height="340" fill="url(#heroSky)"/>

    ${sky(37, 58, 810, 230, 355)}

    ${star(493, 61, 8)}
    ${star(736, 85, 7)}
    ${star(576, 32, 4)}
    ${star(437, 135, 5)}
    ${star(677, 42, 5)}

    <g fill="none" stroke="#fff" opacity=".46">
      <path d="M414 102L469 69L510 118L566 88"/>
      <circle cx="414" cy="102" r="3" fill="white"/>
      <circle cx="469" cy="69" r="3" fill="white"/>
      <circle cx="510" cy="118" r="3" fill="white"/>
      <circle cx="566" cy="88" r="3" fill="white"/>
    </g>

    <circle cx="640" cy="170" r="89" fill="url(#sun)"/>

    <g fill="none" stroke="#fff" opacity=".35">
      <ellipse cx="640" cy="170" rx="112" ry="111"/>
      <ellipse cx="640" cy="170" rx="132" ry="130"/>
    </g>

    <path d="M315 256L431 188L478 211L567 143L616 187
             L700 143L810 187V340H315Z"
          fill="#b3abeb"/>

    <path d="M478 211L567 143L541 189L519 187Z
             M650 172L700 143L722 153L696 154Z"
          fill="#e2ddff"/>

    <path d="M304 306Q450 181 541 230T810 191V340H304Z"
          fill="#8d84d4"/>

    <path d="M310 329Q455 257 539 270T810 235V340H310Z"
          fill="#6259ad"/>

    <path d="M448 340Q552 249 665 244Q747 243 810 266
             V340Z"
          fill="#373568"/>

    <g transform="translate(586 128)">
      <path d="M8 73V126H113V73Z"
            fill="#f6e8dc"/>

      <path d="M81 73H113V126H81Z"
            fill="#d2c5d9"/>

      <path d="M0 73A60 60 0 0 1 120 73Z"
            fill="#373567"/>

      <path d="M16 73A44 60 0 0 1 60 13
               A24 58 0 0 0 42 73Z"
            fill="#6862a0"/>

      <path d="M53 14L67 14L77 73H59Z"
            fill="#242545"/>

      <path d="M-3 73H123V81H-3Z"
            fill="#262746"/>

      <path d="M47 126V103A12 12 0 0 1 71 103V126Z"
            fill="#49447b"/>

      <g fill="#ffbd77">
        <rect x="18" y="91" width="12" height="16" rx="2"/>
        <rect x="87" y="91" width="12" height="16" rx="2"/>
      </g>

      <g transform="rotate(-34 58 35)">
        <rect x="53" y="25" width="72" height="17"
              rx="3" fill="#34345c"/>
        <rect x="71" y="25" width="40" height="6"
              fill="#8984b7"/>
        <rect x="116" y="21" width="13" height="25"
              rx="2" fill="#262646"/>
        <rect x="126" y="24" width="4" height="19"
              fill="#ffc49a"/>
      </g>
    </g>

    <path d="M643 254Q610 273 661 288T609 340H710
             Q745 302 675 281Q642 273 652 254Z"
          fill="#a49acb"/>

    ${pine(549, 211, 1.2, "#353366")}
    ${pine(519, 230, .95, "#353366")}
    ${pine(732, 199, 1.5, "#353366")}
    ${pine(764, 208, 1.45, "#353366")}
    ${pine(466, 265, 1.3, "#343260")}

    <path d="M249 340Q357 306 473 321T616 340Z"
          fill="#484579"/>

    ${pine(787, 243, 2.1, "#27274e")}
    ${pine(745, 274, 1.7, "#27274e")}
    ${pine(412, 287, 1.3, "#484579")}
  `);

  const space = svg("0 0 320 176", `
    <rect width="320" height="176" fill="#dcd7fa"/>

    <circle cx="170" cy="88" r="77"
            fill="none" stroke="#f6f4ff" stroke-width="1.5"/>

    ${sky(65, 40, 320, 176)}

    <g transform="rotate(-20 159 90)">
      <ellipse cx="158" cy="90" rx="109" ry="26"
               fill="none" stroke="#8474c3"
               stroke-width="12"/>

      <circle cx="158" cy="90" r="55" fill="#7163b5"/>

      <path d="M111 61Q157 81 205 61
               M104 87Q156 104 212 87
               M108 111Q155 127 208 111"
            stroke="#a69adc" stroke-width="8" fill="none"/>

      <path d="M49 90A109 26 0 0 0 267 90"
            stroke="#f8ddae" stroke-width="12" fill="none"/>

      <path d="M49 90A109 26 0 0 0 267 90"
            stroke="#ffefca" stroke-width="3" fill="none"/>
    </g>

    ${star(56, 39, 8)}
    ${star(261, 123, 8)}
    ${star(233, 33, 6)}

    <circle cx="77" cy="121" r="9" fill="#fead8d"/>
  `);

  const math = svg("0 0 320 176", `
    <rect width="320" height="176" fill="#ffdfbe"/>

    <g stroke="#f6ba86" opacity=".7">
      ${Array.from({ length: 13 }, (_, i) =>
        `<path d="M${i * 28} 0V176"/>`
      ).join("")}

      ${Array.from({ length: 8 }, (_, i) =>
        `<path d="M0 ${i * 28}H320"/>`
      ).join("")}
    </g>

    <circle cx="169" cy="86" r="66" fill="#ffecd9"/>

    <path d="M82 132L150 29L218 132Z"
          fill="#ed8d69"/>

    <path d="M150 29L150 132H218Z"
          fill="#cf654e"/>

    <path d="M119 77L184 77L218 132H85Z"
          fill="#f5a989"/>

    <circle cx="205" cy="98" r="38" fill="#6a529d"/>

    <path d="M205 60A38 38 0 0 1 243 98H205Z"
          fill="#b399df"/>

    <rect x="62" y="94" width="43" height="43"
          rx="3" transform="rotate(-14 83 115)"
          fill="#fff3d9"/>

    <path d="M65 140H260" stroke="#9c5e52"
          stroke-width="2" stroke-linecap="round"/>

    ${star(75, 40, 8, "#fff9e8")}
    ${star(257, 53, 7, "#fff9e8")}
  `);

  const nature = svg("0 0 320 176", `
    <rect width="320" height="176" fill="#d7ecda"/>

    <circle cx="161" cy="86" r="72" fill="#eaf4d9"/>

    <path d="M157 164Q138 71 187 16"
          stroke="#32694f" stroke-width="5"
          fill="none" stroke-linecap="round"/>

    <g fill="#4c9873">
      <path d="M155 128Q73 137 56 72Q137 61 155 128Z"/>
      <path d="M152 92Q88 80 103 22Q168 37 152 92Z"/>
      <path d="M165 72Q145 21 207 10Q215 53 165 72Z"/>
    </g>

    <g fill="#276c54">
      <path d="M155 144Q180 81 259 105
               Q225 163 155 144Z"/>

      <path d="M159 105Q177 35 246 42
               Q226 104 159 105Z"/>
    </g>

    <g stroke="#c9e0b1" stroke-width="2"
       fill="none" stroke-linecap="round">
      <path d="M155 128L77 85"/>
      <path d="M152 92L114 41"/>
      <path d="M159 105L226 57"/>
      <path d="M155 144L234 118"/>
    </g>

    <circle cx="84" cy="37" r="9" fill="#e4ad55"/>
    <circle cx="257" cy="79" r="5" fill="#e4ad55"/>

    ${star(67, 132, 7)}
    ${star(242, 25, 6)}
  `);

  const physics = svg("0 0 320 176", `
    <rect width="320" height="176" fill="#f7dce5"/>

    <circle cx="166" cy="89" r="67" fill="#fdebf0"/>

    <g fill="none" stroke-linecap="round">
      ${Array.from({ length: 8 }, (_, i) => `
        <path d="M-5 ${75 + i * 7}
                 Q40 ${-10 + i * 7} 83 ${75 + i * 7}
                 T170 ${75 + i * 7}
                 T257 ${75 + i * 7}
                 T344 ${75 + i * 7}"
              stroke="${i < 4 ? "#b85278" : "#74538e"}"
              stroke-width="3.2"
              opacity="${1 - i * .06}"/>
      `).join("")}
    </g>

    <circle cx="166" cy="69" r="27" fill="#77558f"/>
    <circle cx="157" cy="60" r="9" fill="#ac8ac4"/>
    <circle cx="70" cy="117" r="12" fill="#ed9688"/>

    ${star(254, 39, 8)}
    ${star(101, 27, 6)}
  `);

  return {
    hero,
    space,
    math,
    nature,
    physics
  };
})();

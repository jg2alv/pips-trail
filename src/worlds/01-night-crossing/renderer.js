// Cena adaptada de A-canvas-2d-v2.html. Todas as coordenadas são do desenho original.
export const WIDTH = 1672,
  HEIGHT = 940;
const { sin, cos, abs, sqrt, PI, floor } = Math;
const TAU = 2 * PI;
const AMBIENT_AMPLITUDE = 1.1;
const mix = (a, b, f) => a + (b - a) * f,
  clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
function rand(seed = 123) {
  let n = seed >>> 0;
  return (a = 0, b = 1) => ((n = (Math.imul(n, 1664525) + 1013904223) >>> 0), mix(a, b, n / 4294967296));
}
const xs = [355, 579, 798, 1014, 1227, 1436],
  yy = [561, 560, 558, 559, 557, 558],
  radii = [123, 111, 109, 108, 106, 109];
const stones = xs.map((x, i) => {
  let R = rand(896 + i * 1567),
    ring = [];
  for (let j = 0; j < 9; j++) {
    let a = ((j - 0.25) * TAU) / 9 + R(-0.085, 0.085);
    ring.push([cos(a) * radii[i] * R(0.95, 1.01), sin(a) * radii[i] * R(0.94, 1.05)]);
  }
  return { x, v: yy[i], ring };
});
const bank = [
  [24, 395, 188, 173],
  [209, 429, 138, 102],
  [296, 374, 81, 114],
  [444, 393, 138, 132],
  [576, 343, 119, 121],
  [616, 263, 119, 81],
  [732, 282, 79, 78],
  [814, 264, 98, 87],
  [923, 252, 105, 112],
  [1034, 208, 78, 48],
  [1201, 195, 78, 67],
  [1340, 269, 108, 95],
  [1456, 309, 138, 199],
  [1448, 365, 144, 125],
  [1597, 404, 149, 173],
  [1728, 376, 126, 215],
  [39, 498, 134, 157],
  [-45, 568, 131, 182],
  [204, 486, 139, 116],
  [353, 415, 66, 72],
  [145, 460, 97, 98],
  [682, 298, 79, 72],
  [1521, 382, 75, 94],
  [1296, 322, 79, 92]
].sort((a, b) => a[1] - b[1]);
const trees = [
  [753, 194, 89, 357],
  [890, 181, 68, 279],
  [955, 194, 69, 317],
  [1281, 172, 62, 327],
  [1200, 157, 56, 239],
  [585, 252, 138, 572],
  [473, 244, 110, 481],
  [342, 298, 169, 752],
  [102, 335, 193, 782],
  [-41, 344, 212, 698],
  [1389, 223, 142, 422],
  [1534, 286, 179, 688],
  [1700, 457, 231, 727]
];
const tufts = [
  [17, 378, 115],
  [98, 408, 66],
  [331, 321, 85],
  [405, 276, 85],
  [513, 207, 60],
  [563, 260, 77],
  [681, 244, 58],
  [710, 189, 29],
  [828, 212, 33],
  [1022, 207, 56],
  [1267, 244, 51],
  [1407, 296, 77],
  [1454, 235, 64],
  [1536, 334, 69],
  [1599, 404, 68],
  [1691, 475, 149],
  [10, 473, 143],
  [119, 520, 52],
  [68, 741, 137],
  [193, 888, 133],
  [24, 911, 187],
  [350, 980, 168],
  [1078, 886, 135],
  [947, 957, 103],
  [1366, 1023, 218],
  [1584, 817, 182],
  [1715, 735, 240]
];

// No nível de diálogo a postura da Pip permanece fixa. Uma curva cúbica
// interpola os pontos da cauda ao pescoço, variando a altura ao respirar.
const spine = [
  [-84, 1, 1, 18],
  [-65, 19, 11, 9],
  [-39, 20, 16, 3],
  [-6, 11, 20, 15],
  [21, 14, 20, 14],
  [37, 37, 18, 3],
  [39, 55, 15, 0]
];
const ribs = Array.from({ length: 88 }, (_, index) => {
  const s = index / 87;
  const k = s * 6,
    n = Math.min(floor(k), 5),
    a = k - n;
  function component(d) {
    let f = (l) => spine[clamp(l, 0, 6)][d],
      lo = f(n),
      hi = f(n + 1);
    return (
      lo +
      0.5 *
        a *
        (hi -
          f(n - 1) +
          a * (2 * f(n - 1) - 5 * lo + 4 * hi - f(n + 2) + a * (3 * (lo - hi) + f(n + 2) - f(n - 1))))
    );
  }
  return {
    x: xs[0] + component(0),
    y: yy[0] - component(1) + component(3) * 0.52,
    r: component(2),
    z: component(3),
    lift: s * s
  };
});

export function createRenderer(real) {
  const canvas = real.canvas;
  let c = real,
    R,
    glints = [];
  const base = document.createElement('canvas');
  const river = document.createElement('canvas');
  const path = (points) => {
    c.beginPath();
    points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
  };
  const fill = (col) => {
    c.fillStyle = col;
    c.fill();
  };
  const poly = (p, col) => {
    path(p);
    fill(col);
  };
  const line = (p, col, w = 1) => {
    c.beginPath();
    p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.strokeStyle = col;
    c.lineWidth = w;
    c.lineJoin = 'round';
    c.stroke();
  };
  const disk = (x, y, a, b, col, ang = 0) => {
    c.beginPath();
    c.ellipse(x, y, a, b, ang, 0, TAU);
    fill(col);
  };
  const grad = (a, b, d, e, ...list) => {
    let g = c.createLinearGradient(a, b, d, e);
    list.forEach((v, i) => g.addColorStop(i / (list.length - 1), v));
    return g;
  };
  const rgb = (r, g, b) => 'rgb(' + Math.round(r) + ',' + Math.round(g) + ',' + Math.round(b) + ')';
  function halo(x, y, a, b, color, power = 1) {
    c.save();
    c.translate(x, y);
    c.scale(a, b);
    c.globalAlpha *= power;
    let g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, color);
    g.addColorStop(1, color.slice(0, 7) + '00');
    disk(0, 0, 1, 1, g);
    c.restore();
  }
  function pine(x, v, w, h, far = 0) {
    const tx = x + R(-0.26, 0.26) * w,
      tip = v - h,
      base = R(0.14, 0.22) * w;
    poly(
      [
        [x - base, v],
        [tx - 4, tip],
        [tx + 7, tip],
        [x + base, v]
      ],
      far ? '#1b3451' : grad(x - base, v, x + base, v, '#101a2d', '#302239', '#22182d', '#0d192b')
    );
    for (let j = 0; j < 3; j++) {
      let y = v - h * (0.18 + j * 0.16),
        top = y - h * 0.48;
      let px = mix(x, tx, (v - y) / h),
        u = w * (1 - j * 0.21);
      let tip2 = [mix(px, tx, 0.78), top];
      let col = far ? [24, 59, 83] : [8, 39, 50];
      let ring = [];
      for (let i = -3; i <= 3; i++) {
        let a = i / 3;
        ring.push([px + u * a, y - u * 0.17 * a * a + R(-0.19, 0.12) * u]);
      }
      for (let i = 0; i < 6; i++) {
        let l = R(0.28, 1.05) * (0.73 + 0.32 * j);
        let col2 = rgb(col[0] + l * 9, col[1] + l * 46, col[2] + l * 55);
        let mid = [(ring[i][0] + ring[i + 1][0]) / 2 + R(-0.05, 0.05) * u, ring[i][1] - u * R(0.07, 0.36)];
        poly([tip2, ring[i], ring[i + 1]], grad(...tip2, ...mid, col2, far ? '#13304b' : '#082635'));
        poly([mid, ring[i], ring[i + 1]], col2);
        poly([tip2, ring[i], mid], '#2b668333');
      }
    }
  }
  function boulder(x, y, w, h) {
    let power = clamp((x > 0 ? 1 : 0.62) * (1 - Math.hypot(x - 208, y - 346) / 330)) ** 1.5;
    let dark = y > 850 || x < 70 ? 0.65 : y < 220 ? 0.48 : y < 332 ? 0.73 : 0.94;
    function color(l) {
      let z = R(-6, 6),
        d = dark * l;
      return rgb(
        11 + 69 * d + z + 148 * power * l,
        23 + 72 * d + z + 47 * power * l,
        44 + 113 * d + z + 8 * power * l
      );
    }
    // A base convexa mantém as faces laterais sob o topo da pedra.
    const q = R(-0.09, 0.09),
      lampRock = x === 204;
    const point = (u, v) => [x + w * u, y + h * v];
    const foot = [
      point(-1, -0.05),
      point(-0.8, 0.09),
      point(-0.24, 0.17),
      point(0.48, 0.135),
      point(0.91, 0.015),
      point(0.98, -0.13)
    ];
    const shoulder = [
      point(-0.91, -0.39),
      point(-0.69, -0.46),
      point(-0.25 + q, -0.4),
      point(0.45 + q, -0.44),
      point(0.83, -0.41),
      point(0.89, -0.36)
    ];
    const crown = [point(-0.66, -0.66), point(-0.21 + q, -0.86), point(0.39 + q, -0.78), point(0.73, -0.61)];
    if (lampRock) {
      shoulder[1] = point(-0.73, -0.46);
      shoulder[2] = point(-0.26, -0.38);
      shoulder[3] = point(0.48, -0.47);
    }
    halo(x, y + h * 0.085, w * 1.24, h * 0.27, '#071a35', 0.76);
    poly(foot.concat(crown.slice().reverse()), color(0.52));
    for (let i = 0; i < 5; i++) {
      let l = R(0.19, 0.55);
      poly([foot[i], foot[i + 1], shoulder[i + 1]], color(l));
      poly([foot[i], shoulder[i + 1], shoulder[i]], color(l + R(0.05, 0.2)));
    }
    let mid = point(q, -0.6);
    const cap = shoulder.concat(crown.slice().reverse());
    poly(cap, color(0.8));
    for (let i = 0; i < cap.length; i++) poly([cap[i], cap[(i + 1) % cap.length], mid], color(R(0.56, 0.92)));
    if (y > 250 && y < 870) line(foot.slice(1, 5), '#41799358', 1.45);
  }
  function fern(x, y, w, side) {
    for (let j = 0; j < 3; j++) {
      let u = w * (1 - 0.15 * j),
        p = [x, y];
      for (let i = 0; i < 11; i++) {
        let f = i / 11,
          n = [x + side * u * f, y - u * ((1.24 - 0.29 * j) * f - 0.65 * f * f)];
        line([p, n], '#204b52', 2.1);
        p = n;
        for (let d of [-1, 1]) {
          let l = (1 - 0.71 * f) * u * 0.22,
            xx = p[0],
            yy = p[1],
            ax = xx + side * l * 0.93,
            ay = yy + d * l * 0.81;
          let b = [xx + side * l * 0.49, yy + d * l * 0.63];
          poly(
            [p, b, [ax, ay], [xx + side * l * 0.69, yy + d * l * 0.26]],
            grad(xx, yy, ax, ay, '#193e48', d === 1 ? '#448176' : '#559179')
          );
          poly([p, b, [ax, ay]], '#18515874');
        }
      }
    }
  }
  function tuft(x, y, w) {
    for (let i = 0; i < 14; i++) {
      let a = R(-1.36, 1.36),
        h = R(0.38, 1.15) * w,
        x0 = x + R(-0.24, 0.24) * w,
        y0 = y + R(-0.1, 0.1) * w;
      let ex = x0 + h * sin(a),
        ey = y0 - h * cos(a) * 0.83 + abs(a) * w * 0.21;
      let m = [mix(x0, ex, 0.53), mix(y0, ey, 0.52) - w * 0.21],
        s = h * R(0.075, 0.145),
        l = R(0.28, 1.14);
      let pts = [
        [x0, y0],
        [m[0] - s * cos(a), m[1] - s * sin(a)],
        [ex, ey],
        [m[0] + s * cos(a), m[1] + s * sin(a)]
      ];
      poly(pts, grad(x0, y0, ex, ey, '#092739', rgb(16 + l * 43, 53 + l * 79, 65 + l * 60)));
      poly([pts[0], m, pts[2], pts[3]], '#0518336b');
    }
  }
  function water() {
    c.fillStyle = grad(0, 145, 0, 988, '#0d2b48', '#075370', '#0a7493', '#125370', '#105e78');
    c.fillRect(-750, 140, 3200, 1550);
    halo(940, 524, 580, 570, '#00b0cd', 0.49);
    halo(211, 603, 164, 590, '#f59242', 0.24);
    for (let i = 0; i < 7300; i++) {
      let x = R(-30, 1710),
        y = R(160, 1010),
        w = R(10, 91) * (0.27 + y / 1100),
        h = w * R(0.08, 0.41);
      let d = sin(x * 0.032 + y * 0.036) * 0.6 + cos(x * 0.021 - y * 0.056) * 0.48;
      let a = R(0.035, 0.28);
      let col = d + R(-0.9, 0.6) > 0.61 ? '#35d9ed' : '#01293c';
      if (abs(x - (210 + 29 * sin(y * 0.038))) < R(32, 87) && y > 448) {
        col = '#ffb65f';
        a *= 0.78;
      }
      c.globalAlpha = a;
      poly(
        [
          [x - w, y],
          [x - w * 0.36, y - h * 0.69],
          [x + w * 0.4, y - h * 0.49],
          [x + w, y],
          [x + w * 0.49, y + h * 0.56],
          [x, y + h]
        ],
        col
      );
    }
    c.globalAlpha = 1;
    for (let i = 0; i < 350; i++) {
      let y = R(240, 964),
        amber = i < 72,
        x = amber ? 224 + R(-78, 78) + sin(y * 0.045) * 30 : R(275, 1660);
      let w = R(5, 44) * (y / 950 + 0.2);
      if (amber && y < 445) continue;
      let k = R(0.13, 0.68);
      glints.push({ x, y, w, k, amber, phase: R(0, TAU) });
    }
    halo(1500, 510, 501, 412, '#071432', 0.72);
    halo(40, 694, 235, 512, '#121831', 0.76);
  }
  function lantern() {
    let x = 202,
      y = 375;
    c.save();
    c.translate(x, y);
    halo(-18, 50, 160, 81, '#ffb950', 0.69);
    function frustum(y1, r1, y2, r2, hue) {
      const points = (h, w) => [
        [-w, h - w * 0.14],
        [-w * 0.25, h + w * 0.21],
        [w * 0.9, h - w * 0.08],
        [w * 0.2, h - w * 0.23]
      ];
      let a = points(y1, r1),
        b = points(y2, r2);
      poly([a[0], a[1], b[1], b[0]], hue[0]);
      poly([a[1], a[2], b[2], b[1]], hue[1]);
      if (hue[2]) poly(b, hue[2]);
    }
    halo(-2, 49, 94, 20, '#180e24', 0.78);
    poly(
      [
        [-67, 38],
        [-17, 63],
        [60, 43],
        [60, 47],
        [-18, 66],
        [-67, 42]
      ],
      '#271d3294'
    );
    frustum(48, 67, 31, 65, ['#30283d', '#252238', '#7b5464']);
    frustum(30, 66, 12, 44, ['#64424b', '#43334d', '#5e485f']);
    frustum(19, 44, -43, 36, ['#513446', '#403048', '#614457']);
    frustum(-32, 68, -51, 68, ['#372337', '#211b30', '#a35e42']);
    frustum(-47, 69, -60, 52, ['#775042', '#aa6041', '#cf8754']);
    frustum(-56, 55, -126, 55, ['#ffc248', '#ffe277', '#de884e']);
    frustum(-86, 56, -92, 56, ['#582523', '#742d21']);
    for (let [a, b] of [
      [-55, -7],
      [-34, 1],
      [-14, 10],
      [16, 5],
      [46, -4]
    ]) {
      c.fillStyle = '#53242a';
      c.fillRect(a - 3, b - 133, 8, 79);
    }
    frustum(-120, 83, -132, 85, ['#2a2334', '#311f2f', '#503246']);
    frustum(-130, 106, -179, 27, ['#37324b', '#50415d', '#825364']);
    frustum(-179, 28, -195, 28, ['#242139', '#453652', '#676189']);
    frustum(-196, 28, -207, 7, ['#625175', '#4b4063', '#676189']);
    c.globalCompositeOperation = 'lighter';
    halo(-2, -82, 119, 104, '#ff781c', 0.38);
    halo(-3, -79, 58, 43, '#ffa530', 0.35);
    c.restore();
  }
  function stone(S, i) {
    let { x, v, ring } = S,
      top = ring.map(([u, w]) => [x + u, v + w * 0.51]);
    let mid = ring.map(([u, w]) => [x + u * 1.044, v + 28 + w * 0.51]);
    let low = ring.map(([u, w]) => [x + u * 0.962, v + 47 + w * 0.51]);
    halo(x, v + 51, 174, 83, '#01162d', 0.96);
    poly(low, '#0e2337');
    for (let j = 0; j < 6; j++) {
      let k = (j + 1) % 9;
      let l = R(0, 1);
      poly(
        [top[j], top[k], mid[k], mid[j]],
        grad(
          ...top[j],
          ...mid[k],
          rgb(64 + 24 * l, 55 + 17 * l, 88 + 34 * l),
          rgb(37 + 21 * l, 31 + 15 * l, 70 + 30 * l)
        )
      );
      poly([mid[j], mid[k], low[k], low[j]], '#202341');
      poly([top[j], mid[k], mid[j]], '#17153247');
      poly([low[j], mid[k], mid[j]], '#393a6944');
    }
    poly(
      top,
      grad(
        x - 60,
        v - 65,
        x + 37,
        v + 60,
        i < 2 ? '#ada0b4' : '#9395c3',
        i < 2 ? '#8b7d9c' : '#7478a5',
        i < 2 ? '#6b6689' : '#535783'
      )
    );
    c.save();
    path(top);
    c.clip();
    for (let k = 0; k < 59; k++) {
      let xx = x + R(-110, 110),
        y = v + R(-57, 57);
      poly(
        [
          [xx, y],
          [xx + R(-45, 60), y + R(-30, 33)],
          [xx + R(-50, 54), y + R(-28, 43)]
        ],
        k % 2 ? '#ffffff0b' : '#302c5910'
      );
    }
    if (i < 2) halo(x - 90, v - 15, 153, 121, '#ff9c52', i === 0 ? 0.4 : 0.19);
    c.restore();
    line([...top, top[0]], '#d0c5f943', 1.4);
  }
  function paint(density) {
    R = rand(226);
    glints = [];
    base.width = Math.ceil(WIDTH * density);
    base.height = Math.ceil(HEIGHT * density);
    c = base.getContext('2d');
    c.scale(base.width / WIDTH, base.height / HEIGHT);
    c.fillStyle = grad(0, -240, 0, 480, '#0a1934', '#25466c', '#547e99');
    c.fillRect(-500, -400, WIDTH + 1000, HEIGHT + 800);
    for (let i = 0; i < 90; i++) pine(R(-500, WIDTH + 500), R(125, 260), R(27, 64), R(233, 521), 1);
    halo(950, 152, 661, 320, '#3473ad', 0.51);
    // A camada de margens, pedras e sombras cobre o rio em movimento.
    c.clearRect(-500, 140, WIDTH + 1000, HEIGHT + 800);
    const landscape = c;
    river.width = 2080;
    river.height = 950;
    c = river.getContext('2d');
    c.translate(204, 0);
    water();
    c = landscape;
    c.fillStyle = grad(0, 85, 0, 321, '#112b49', '#071e2d', '#153343');
    poly(
      [
        [-600, -2],
        [2400, 0],
        [2400, 352],
        [1524, 317],
        [1324, 221],
        [1120, 155],
        [935, 196],
        [711, 220],
        [314, 289],
        [-500, 357]
      ],
      c.fillStyle
    );
    for (let i = 0; i < 38; i++) {
      let x = R(-50, 1710);
      boulder(x, R(141, 194), R(35, 82), R(25, 61));
    }
    for (let tr of trees) pine(...tr);
    halo(939, 152, 475, 247, '#296594', 0.51);
    // A margem mais distante é desenhada primeiro.
    for (const [x, y, w, h] of bank) {
      halo(x, y, w * 1.7, h * 0.6, '#091329', 0.71);
      boulder(x, y, w, h);
    }
    c.fillStyle = grad(0, 59, 0, 343, '#0b243e77', '#07213800');
    c.fillRect(-700, 0, WIDTH + 1400, 350);
    for (let i = 0; i < 16; i++) tuft(...tufts[i]);
    tuft(447, 235, 99);
    tuft(901, 170, 35);
    tuft(1516, 275, 119);
    tuft(746, 196, 51);
    tuft(1383, 229, 58);
    tuft(340, 336, 78);
    halo(205, 363, 258, 231, '#f98130', 0.28);
    lantern();
    boulder(933, 384, 78, 75);
    halo(934, 402, 95, 18, '#051736', 0.57);
    line(
      [
        [866, 391],
        [907, 399],
        [964, 395],
        [1005, 387]
      ],
      '#53b7ce6b',
      1.8
    );
    for (let i = 0; i < 6; i++) stone(stones[i], i);
    halo(205, 422, 246, 242, '#ffb356', 0.11);
    const nearRocks = [
      [1045, 862, 94, 119],
      [1118, 849, 59, 83],
      [1710, 537, 136, 198],
      [1728, 749, 117, 174],
      [1456, 1026, 338, 300],
      [1703, 873, 188, 207],
      [-22, 886, 153, 165],
      [149, 954, 157, 207],
      [348, 1011, 159, 141],
      [643, 1020, 149, 149]
    ];
    for (const p of nearRocks.sort((a, b) => a[1] - b[1])) boulder(...p);
    for (let i = 16; i < tufts.length; i++) tuft(...tufts[i]);
    tuft(72, 1012, 260);
    tuft(79, 904, 156);
    tuft(1675, 759, 192);
    tuft(1331, 996, 136);
    tuft(1058, 967, 153);
    fern(-38, 761, 219, 1);
    fern(1750, 705, 223, -1);
    fern(1029, 941, 202, 1);
    fern(29, 445, 124, 1);
    fern(19, 991, 312, 1);
    fern(321, 339, 91, 1);
    outline();
    c = real;
  }
  function outline() {
    const { x, v, ring } = stones[0];
    const top = ring.map(([u, w]) => [x + 0.97 * u, v + w * 0.495]);
    c.save();
    c.shadowBlur = 15;
    c.shadowColor = '#ffa720';
    line([...top, top[0]], '#ffdb70', 5);
    c.restore();
  }

  function pip(t, flame) {
    const warm = clamp(Math.exp(-(((xs[0] - 202) / 374) ** 2)) * flame);
    const blink = 1 - 0.96 * Math.pow(Math.max(0, cos(((t - 2.8) * TAU) / 5.3)), 650);
    const breath = sin(t * 1.78) * 1.9;
    const pts = ribs.map((p) => [p.x, p.y - breath * p.lift]);
    for (let i = 6; i < ribs.length; i += 4) {
      let p = ribs[i];
      halo(p.x, yy[0] + p.z * 0.52 + 7, 32, 16, '#160e24', 0.27);
    }
    const [kx, ky] = pts[pts.length - 1];
    const x = kx + 7,
      y = ky - 25;
    const tone = (v) =>
      rgb(
        73 + 132 * v + warm * (38 + 22 * v),
        108 + 139 * v + warm * 8,
        56 + 75 * v + 43 * v ** 6 - warm * 32
      );
    for (let i = 0; i < pts.length; i++) {
      const r = ribs[i].r,
        [bx, by] = pts[i];
      let [px, py] = pts[Math.max(0, i - 2)],
        [nx, ny] = pts[Math.min(i + 2, pts.length - 1)];
      const dx = nx - px,
        dy = ny - py,
        l = Math.hypot(dx, dy) || 1;
      let vx = (dy / l) * r,
        vy = (-dx / l) * r;
      let strength = clamp((dx * 1.18 - dy * 0.86) / l, -1, 1);
      let g = c.createLinearGradient(bx + vx, by + vy, bx - vx, by - vy);
      for (let k = 0; k < 7; k++) {
        let u = 1 - k / 3,
          br = clamp(0.63 + 0.42 * u * strength - 0.13 * u * u);
        g.addColorStop(k / 6, tone(br));
      }
      disk(bx, by, Math.max(r * 0.53, 2), r, g, Math.atan2(dy, dx));
    }
    c.beginPath();
    c.moveTo(kx, ky + 4);
    c.quadraticCurveTo(kx, ky - 6, x, ky - 15);
    c.strokeStyle = tone(0.63);
    c.lineCap = 'round';
    c.lineWidth = 26;
    c.stroke();
    c.save();
    c.translate(kx, ky + 5);
    c.rotate(0.12);
    const cloth = grad(
      -14,
      -11,
      6,
      14,
      rgb(239 + 16 * warm, 116 + 47 * warm, 100),
      rgb(219 + 33 * warm, 54 + 26 * warm, 58),
      '#a12030'
    );
    disk(0, 1, 23, 11, cloth);
    poly(
      [
        [-21, -2],
        [22, -3],
        [15, 18],
        [-14, 8]
      ],
      cloth
    );
    c.translate(-19, 1);

    disk(-10, 8, 13, 5, '#da352c', -0.56);
    disk(-10, -3, 13, 6, '#ff6046', 0.37);
    disk(0, 0, 8, 8, cloth);
    c.restore();
    c.save();
    c.translate(x, y);
    c.rotate(-0.13);
    let face = c.createRadialGradient(-17, -20, 4, -6, -9, 61);
    const light = warm;
    face.addColorStop(0, rgb(226 + 37 * light, 255, 212 - 38 * light));
    face.addColorStop(0.52, rgb(185 + 54 * light, 231 + 9 * light, 134 - 32 * light));
    face.addColorStop(0.78, rgb(147 + 45 * light, 198 + 10 * light, 97 - 23 * light));
    face.addColorStop(1, rgb(103 + 29 * light, 142 + 8 * light, 76 - 24 * light));
    disk(0, 0, 42, 34, face);
    c.beginPath();
    c.ellipse(0, 0, 41.35, 33.5, 0, PI * 0.97, PI * 1.85);
    c.lineWidth = 2.1;
    c.strokeStyle = rgb(203 + 62 * light, 239 + 13 * light, 250 - 82 * light);
    c.stroke();
    let left = 17;
    for (let d of [-1, 1]) {
      let xx = left + 16 * d,
        ey = -3 - d * 2.7;
      disk(xx, ey, 5.8 - d, 7.6 * blink, '#181926', -0.12);
      if (blink > 0.66) disk(xx - 1.6, ey - 3, 1.45, 1.57, '#ffffe7');
    }
    c.strokeStyle = '#392127';
    c.lineWidth = 2.7;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(left - 5.1, 5);
    c.bezierCurveTo(left - 1, 10, left + 6, 10, left + 8, 4);
    c.stroke();
    disk(left - 20, 8, 6.8, 3.5, '#ff9d656e', 0.08);
    c.restore();
  }
  function drawRiver({ worldW, worldH, ox, oy }, f, wind) {
    // A refração desloca pequenas faixas da textura do rio conforme o tempo.
    c.save();
    const sy = canvas.height / worldH;
    c.setTransform(1, 0, 0, 1, 0, 0);
    for (let row = Math.max(0, floor((140 - oy) * sy)); row < canvas.height; row += 4) {
      const y = oy + row / sy;
      const caustic =
        2.35 * sin(0.047 * y - 0.78 * f) + 1.8 * sin(0.081 * y - 0.46 * f) + 1.4 * sin(0.023 * y - f * 0.55);
      const rise = 1.32 * cos(0.035 * y - 0.53 * f) + 0.63 * sin(0.077 * y - 0.62 * f);
      const sourceX = 204 + ox + caustic * AMBIENT_AMPLITUDE;
      const sourceY = y + rise * AMBIENT_AMPLITUDE;
      c.drawImage(river, sourceX, sourceY, worldW, 4 / sy, 0, row, canvas.width, 4);
    }
    c.restore();
    // Pontos de luz acompanham a correnteza.
    for (const { x, y, w, k, amber, phase } of glints) {
      if (amber) continue;
      let l = 0.58 + 0.3 * AMBIENT_AMPLITUDE * cos(f * 0.57 + phase);
      let px = x + 8 * AMBIENT_AMPLITUDE * sin(f * 0.37 + phase),
        py = y + 12 * AMBIENT_AMPLITUDE * sin(f * 0.34 + phase),
        width = w * l;
      c.globalAlpha = l * k * 0.48;
      poly(
        [
          [px - width, py],
          [px - width * 0.13, py - width * 0.16],
          [px + width, py],
          [px + 0.14 * width, py + width * 0.13]
        ],
        '#8adfe9'
      );
    }
    c.globalAlpha = 1;
    // O reflexo da lanterna acompanha a chama e a correnteza.
    c.save();
    c.globalCompositeOperation = 'screen';
    halo(210, 545, 116, 407, '#ff902b', 0.32 + wind);
    for (let j = 0; j < 81; j++) {
      let y = 472 + j * 5.7 + sin(j * 0.6 - f * 0.6) * 1.3 * AMBIENT_AMPLITUDE;
      let dx = 19 * sin(j * 0.34 - f * 0.74) + 7 * cos(j * 0.72 - f * 0.93) + 13 * sin(j * 4.13 + f * 0.21);
      let x = 201 + dx * AMBIENT_AMPLITUDE + sin(j * 7.3) * 6;
      let w = (22 + 13 * cos(j * 1.08 - f * 0.81) + 8 * sin(j * 0.58 + f * 0.38)) * (1 + 0.42 * wind);
      let fade = clamp(1 - j / 84);
      c.globalAlpha = (0.49 + 0.15 * cos(f * 0.7 + j * 1.61)) * fade * (1 + wind * 1.8);
      poly(
        [
          [x - w, y],
          [x - 5, y - 3],
          [x + w, y - 0.6],
          [x + 7, y + 2.8],
          [x - w * 0.47, y + 2.4]
        ],
        j % 4 ? '#ffae36' : '#ffeb97'
      );
    }
    c.restore();
    for (let i = 0; i < 6; i++) {
      let x = xs[i],
        y = yy[i] + 48;
      for (let j = 0; j < 4; j++) {
        let px = x + 90 * sin(j * 1.7 + i * 4 + f * 0.08);
        let py = y + sqrt(1 - ((px - x) / 109) ** 2) * 57 + 2 + j * 1.3;
        c.globalAlpha = 0.21 + 0.1 * sin(i + 3 * j + f * 0.8);
        let w = 14 + 5 * cos(f + i * 2);
        poly(
          [
            [px - w, py],
            [px - 3, py - 2],
            [px + w, py + 1.5],
            [px + 5, py + 1.5]
          ],
          i ? '#4ad7ee' : '#ffc982'
        );
      }
    }
    c.globalAlpha = 1;
  }
  function lanternLight(wind) {
    c.save();
    c.globalCompositeOperation = 'screen';
    halo(204, 287, 164 + wind * 93, 159 + wind * 74, '#ff9d31', 0.2 + wind * 1.4);
    halo(200, 290, 66, 54, '#ffe793', 0.29 + wind * 1.75);
    halo(202, 364, 286, 216, '#f4913d', 0.18 + wind * 1.1);
    halo(180, 425, 154, 68, '#ffb949', 0.23 + wind * 1.12);
    halo(298, 506, 136, 102, '#ff953a', 0.107 + wind * 0.7);
    c.restore();
  }

  // Prepare a floresta e o leito do rio uma vez por resolução.
  let density = 0;
  return {
    draw(viewport, time) {
      const { worldW, worldH, ox, oy } = viewport;
      const sx = canvas.width / worldW,
        sy = canvas.height / worldH;
      const quality = sx > 1.05 ? 1.5 : 1;
      if (density !== quality) {
        density = quality;
        paint(density);
      }
      const wind = 0.033 * sin(1.72 * time) + 0.017 * sin(2.64 * time + 0.4) + 0.008 * sin(4.16 * time + 1.2);
      c.setTransform(sx, 0, 0, sy, -ox * sx, -oy * sy);
      const flicker = wind * AMBIENT_AMPLITUDE;
      drawRiver(viewport, time, flicker);
      c.drawImage(base, 0, 0, WIDTH, HEIGHT);
      lanternLight(flicker);
      pip(time, 1 + wind);
    }
  };
}

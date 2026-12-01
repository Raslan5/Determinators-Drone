/*
  Top-down layout of our quadcopter, built from photos of the parts, shared by the hero animation and
  the "What's inside" diagram. Coordinates are in a 600×600 drawing, centre
  (300, 300), front of the drone pointing up.

  Motor numbering and spin follow ArduCopter's Quad-X layout:
  M1 front right CCW, M2 rear left CCW, M3 front left CW, M4 rear right CW.
*/

import { ui } from "../content.js";
import { inV2Folder } from "../lib/photos.js";

export const CENTER = 300;
export const ARM_ANGLES = { FR: -45, RR: 45, RL: 135, FL: -135 };
export const MOTORS = [
  { n: 1, pos: "FR", dir: "ccw" },
  { n: 2, pos: "RL", dir: "ccw" },
  { n: 3, pos: "FL", dir: "cw" },
  { n: 4, pos: "RR", dir: "cw" },
];

const rad = (d) => (d * Math.PI) / 180;
export const polar = (angle, r) => [CENTER + r * Math.cos(rad(angle)), CENTER + r * Math.sin(rad(angle))];

/* ---------------------------------------------------------------- parts */

/*
  Each part is a photo from photos/parts_drone/ (transparent PNG), found by file
  name through lib/photos.js. Photos are decorative: the groups that show them
  carry the accessible label. `w` is the width in drawing units, `nat` the
  photo's pixel size, `rot` a turn that brings the photo's long axis to the
  drawing's reference direction (horizontal, like the old line drawing).
*/
const PHOTOS = inV2Folder("parts_drone");
const urlOf = (base) => PHOTOS.find((x) => x.base === base)?.url;

function Photo({ file, nat, w, rot = 0, className, hub = [0.5, 0.5] }) {
  const h = (w * nat[1]) / nat[0];
  return (
    <image
      href={urlOf(file)}
      x={-hub[0] * w}
      y={-hub[1] * h}
      width={w}
      height={h}
      preserveAspectRatio="xMidYMid meet"
      transform={rot ? `rotate(${rot})` : undefined}
      className={className}
      aria-hidden="true"
    />
  );
}

const ARM_FILES = { FR: "brazo", RL: "brazo2", FL: "brazo3", RR: "brazo4" };
/* In all four motor photos the cables leave downward (+90deg): turning each by arm angle + 90 points them at the frame. */
const MOTOR_FILES = { FR: "motor_plata_naranja", FL: "motor_noplata_naranja", RL: "motor_plata_negro", RR: "motor_noplata_negro" };
const MOTOR_NAT = {
  motor_plata_naranja: [653, 673],
  motor_noplata_naranja: [624, 652],
  motor_plata_negro: [659, 669],
  motor_noplata_negro: [628, 647],
};
/* Silver-nut props turn CCW, black-nut props CW. */
const PROP_FILES = { FR: "helice_plata", RL: "helice_plata", FL: "helice_noplata", RR: "helice_noplata" };
const PROP_NAT = { helice_plata: [1780, 199], helice_noplata: [1780, 203] };
/* Measured shaft / hub centre as a fraction of each photo (x, y from the top-left). */
const MOTOR_HUB = {
  motor_plata_naranja: [0.487, 0.33],
  motor_noplata_naranja: [0.5, 0.356],
  motor_plata_negro: [0.47, 0.336],
  motor_noplata_negro: [0.5, 0.359],
};
const PROP_HUB = { helice_plata: [0.5, 0.447], helice_noplata: [0.499, 0.468] };
const MOTOR_W = 54;
const PROP_W = 220;

/* Shaft position relative to the motor part origin (photo centre) once the motor is turned by its arm angle + 90. */
function shaftOffset(pos) {
  const f = MOTOR_FILES[pos];
  const [nw, nh] = MOTOR_NAT[f];
  const [hx, hy] = MOTOR_HUB[f];
  const dx = (hx - 0.5) * MOTOR_W;
  const dy = (hy - 0.5) * ((MOTOR_W * nh) / nw);
  const a = rad(ARM_ANGLES[pos] + 90);
  return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a)];
}

const Battery = () => (
  <g className="k-battery">
    <Photo file="bat" nat={[335, 144]} w={200} />
  </g>
);

const Plate = () => (
  <g className="k-frame">
    <Photo file="frame" nat={[336, 329]} w={170} />
  </g>
);

/* The arm photo is a vertical tube: turned to lie along the arm (x axis). */
const arm = (pos) => () => (
  <g className="k-frame">
    <Photo file={ARM_FILES[pos]} nat={[73, 354]} w={33} rot={-90} />
  </g>
);

const motor = (pos) => () => (
  <g className="k-motor">
    <Photo file={MOTOR_FILES[pos]} nat={MOTOR_NAT[MOTOR_FILES[pos]]} w={MOTOR_W} />
  </g>
);

/* Spin-direction cue: fixed arc + label, counter-rotated so it stays upright and never turns with the blade. */
function SpinCue({ dir, r }) {
  return (
    <g className="spin-cue" transform={`rotate(${(-r).toFixed(2)})`} aria-hidden="true">
      <g transform={dir === "ccw" ? "scale(-1 1)" : undefined}>
        <path className="spin-cue__arc" d="M-59.1 -70.5A92 92 0 0 1 59.1 -70.5" />
        <path className="spin-cue__head" d="M57.3 -79.2L62.2 -67.9L50.3 -70.8" />
      </g>
      <text className="spin-cue__label" y="-100" textAnchor="middle">{ui.spin[dir === "ccw" ? "ccw" : "cw"].label}</text>
    </g>
  );
}

const prop = (pos) =>
  function Prop({ dir = "cw", r = 0 }) {
    const file = PROP_FILES[pos];
    return (
      <g className="k-prop">
        <circle className="prop-disc" r="108" />
        <g className={`spin ${dir}`} style={{ transformBox: "view-box", transformOrigin: "0px 0px" }}>
          <Photo file={file} nat={PROP_NAT[file]} w={PROP_W} hub={PROP_HUB[file]} className="blade" />
        </g>
        <SpinCue dir={dir} r={r} />
      </g>
    );
  };

const Cube = () => (
  <g className="k-cube">
    <Photo file="cube" nat={[115, 230]} w={55} />
  </g>
);

const Gps = () => (
  <g className="k-gps">
    <Photo file="antena" nat={[131, 231]} w={49} />
  </g>
);

const Radio = () => (
  <g className="k-rx">
    <Photo file="radio" nat={[110, 85]} w={56} />
  </g>
);

const POS = ["FR", "RR", "RL", "FL"];
const RENDER = {
  battery: Battery,
  plate: Plate,
  cube: Cube,
  gps: Gps,
  radio: Radio,
  ...Object.fromEntries(POS.flatMap((p) => [[`arm-${p}`, arm(p)], [`motor-${p}`, motor(p)], [`prop-${p}`, prop(p)]])),
};

export function Part({ kind, x, y, r = 0, s = 1, dir }) {
  const Shape = RENDER[kind];
  const t = `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)})${s !== 1 ? ` scale(${s.toFixed(4)})` : ""}`;
  return (
    <g transform={t}>
      <Shape dir={dir} r={r} />
    </g>
  );
}

/* ------------------------------------------------------- assembled layout */

const xy = ([x, y]) => ({ x, y });
const shaftPos = (pos) => {
  const [x, y] = polar(ARM_ANGLES[pos], 200);
  const [dx, dy] = shaftOffset(pos);
  return [x + dx, y + dy];
};

/** Every part in its assembled position, in drawing order (bottom to top). */
export const ASSEMBLED = [
  { id: "battery", kind: "battery", x: 300, y: 300, r: 90 },
  ...["FR", "RR", "RL", "FL"].map((p) => ({ id: `arm-${p}`, kind: `arm-${p}`, ...xy(polar(ARM_ANGLES[p], 120)), r: ARM_ANGLES[p] })),
  { id: "plate", kind: "plate", x: 300, y: 300, r: 0 },
  { id: "cube", kind: "cube", x: 300, y: 300, r: 0 },
  { id: "radio", kind: "radio", x: 352, y: 250, r: 0 },
  { id: "gps", kind: "gps", x: 300, y: 204, r: 0 },
  ...MOTORS.map((m) => ({ id: `motor-${m.pos}`, kind: `motor-${m.pos}`, ...xy(polar(ARM_ANGLES[m.pos], 200)), r: ARM_ANGLES[m.pos] + 90 })),
  ...MOTORS.map((m) => ({ id: `prop-${m.pos}`, kind: `prop-${m.pos}`, ...xy(shaftPos(m.pos)), r: ARM_ANGLES[m.pos], dir: m.dir })),
];

/** Shared <defs>: the cutting-mat grid and the soft shadow. */
export function DroneDefs({ prefix }) {
  return (
    <defs>
      <pattern id={`${prefix}-grid`} width="30" height="30" patternUnits="userSpaceOnUse">
        <path d="M30 0H0V30" className="mat-line" />
      </pattern>
      <pattern id={`${prefix}-grid-major`} width="150" height="150" patternUnits="userSpaceOnUse">
        <path d="M150 0H0V150" className="mat-line mat-line--major" />
      </pattern>
      <filter id={`${prefix}-shadow`} x="-30%" y="-30%" width="160%" height="160%">
        <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.28 0" />
        <feGaussianBlur stdDeviation="9" />
      </filter>
    </defs>
  );
}

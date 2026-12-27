import type { Fig, Pose, Prop, P } from './rig';

/* Poses-base reutilizadas. y=184 é o chão; em pé o quadril fica em y≈104. */
const up: Pose = { hip: [120, 104.4], t: -90, foot: [120, 179] };
const armsBack = { arm: [125, -70] as P }, armsBackLean = { arm: [155, -38] as P };
const armsFront = { arm: [-10, -165] as P };
const goblet = { arm: [72, -52] as P };
const fig = (a: Pose, b: Pose | undefined, props: Prop[], track?: Fig['track'], x: Partial<Fig> = {}): Fig => ({ a, b, props, track, ...x });

const squat = (props: Prop[], ua: Partial<Pose>, ub: Partial<Pose>, lean = -60) =>
  fig({ ...up, ...ua }, { hip: [101, 143], t: lean, head: 14, foot: [120, 179], ...ub }, props, 'hip', { off: [-30, 0] });
const hinge = (props: Prop[], hands: [P, P] | null, ua: Partial<Pose> = {}, ub: Partial<Pose> = {}) =>
  fig({ ...up, ...(hands ? { hand: hands[0] } : {}), ...ua }, { hip: [98, 112], t: -12, head: -8, foot: [120, 179], ...(hands ? { hand: hands[1] } : {}), ...ub }, props, 'hip', { off: [-26, 0] });
const thrustA: Pose = { hip: [112, 166], t: 220, head: 10, foot: [156, 179], hand: [118, 153] };
const thrustB: Pose = { hip: [121, 140], t: 182, head: 28, foot: [156, 179], hand: [120, 127] };
const benchL: Prop = ['bench', 36, 143, 50];
const bridgeA: Pose = { hip: [118, 173], t: 181, foot: [156, 179], hand: [118, 178] };
const bridgeB: Pose = { hip: [114, 152], t: 153, foot: [156, 179], hand: [118, 178] };
const quadA: Pose = { hip: [92, 141], t: -6, head: -4, arm: [87, 88], leg: [90, 180], toe: 100, toe2: 100, arm2: [87, 88], leg2: [90, 180] };
const lunge = (props: Prop[], b0: Partial<Pose> = {}, a0?: Pose) =>
  fig({ ...(a0 ?? { hip: [116, 110], t: -90, foot: [146, 179], foot2: [84, 172], toe2: 58 }), ...b0 }, { hip: [116, 139], t: -86, foot: [146, 179], foot2: [82, 172], toe2: 58, ...b0 }, props, 'hip', { off: [-42, 0] });
const supine: Pose = { hip: [128, 131], t: 180, foot: [162, 179] };
const bench: Prop = ['bench', 58, 140, 88];
const press = (props: Prop[], x: Partial<Fig> = {}) => fig({ ...supine, hand: [84, 85] }, { ...supine, hand: [90, 121] }, props, 'hand', { off: [26, 0], ...x });
const incl: Pose = { hip: [124, 148], t: 220, foot: [164, 179] };
const inclBench: Prop = ['incl', 128, 159, 64, 220, 24];
const ipress = (props: Prop[]) => fig({ ...incl, hand: [91, 75] }, { ...incl, hand: [101, 110] }, props, 'hand', { off: [26, 4] });
const seated = { hip: [98, 141] as P, leg: [3, 88] as P };
const seat: Prop = ['bench', 78, 151, 44];
const plankHi = { a: { hip: [102.8, 149.2] as P, t: -19.3, foot: [32, 174] as P, toe: 66, hand: [146, 180] as P }, b: { hip: [106.7, 167] as P, t: -5, foot: [32, 174] as P, toe: 66, hand: [146, 180] as P } };
const curl = (props: Prop[], x: Partial<Pose> = {}) => fig({ ...up, arm: [93, 84], ...x }, { ...up, arm: [88, -62], ...x }, props, 'hand', { off: [18, 0] });
const ohpF = (props: Prop[], seatd = false, a0?: P) => {
  const y = seatd ? 30 : 0; const base: Pose = seatd ? { hip: [120, 134], fs: 0.3, leg: [80, 92] } : { hip: [120, 104], foot: [130, 179] };
  return fig({ ...base, hand: a0 ? [a0[0], a0[1] + y] : [148, 58 + y], elbow: -1 }, { ...base, hand: [144, 16 + y], elbow: -1 }, props, 'hand', { v: 'f', off: [22, 0] });
};
const lat = (props: Prop[], seatd = false) => { const base: Pose = seatd ? { hip: [120, 134], fs: 0.3, leg: [80, 92] } : { hip: [120, 104], foot: [128, 179] }; return fig({ ...base, arm: [82, 80] }, { ...base, arm: [4, -2] }, props, 'hand', { v: 'f', off: [10, 4] }); };
const stride = (inc: number, props: Prop[], run: boolean): Fig => {
  const A = run ? { foot: [146, 158 - inc] as P, foot2: [74, 156 - inc] as P, toe2: 80 } : { foot: [140, 176 - inc * 0.7] as P, foot2: [98, 173 - inc * 0.2] as P, toe2: 32 };
  const B = run ? { foot: [80, 154 - inc] as P, foot2: [140, 160 - inc] as P, toe: 80 } : { foot: [98, 173 - inc * 0.2] as P, foot2: [140, 176 - inc * 0.7] as P, toe: 32 };
  const h: P = [118, (run ? 100 : 104) - inc * 0.6]; const t = run ? -80 : inc ? -78 : -88;
  return fig({ hip: h, t, ...A, arm: [128, run ? 30 : 80], arm2: [58, run ? -45 : 20] }, { hip: h, t, ...B, arm: [58, run ? -45 : 20], arm2: [128, run ? 30 : 80] }, props, undefined);
};

export const FIGS: Record<string, Fig> = {
  /* ---- agachar ---- */
  squatBack: squat([['bar', 'shB']], armsBack, armsBackLean),
  squatFront: squat([['bar', 'shF']], armsFront, { ...armsFront, t: -72, hip: [103, 144] }, -72),
  squatGoblet: squat([['dbv', 'hand']], goblet, { ...goblet, t: -70, hip: [103, 144] }, -70),
  squatBody: squat([], { arm: [70, 60] }, { arm: [0, -4] }, -56),
  squatSmith: fig({ hip: [122, 105], t: -90, foot: [134, 179], ...armsBack }, { hip: [104, 142], t: -66, foot: [134, 179], arm: [150, -45] }, [['rail', 'shB'], ['bar', 'shB']], 'hip', { off: [-26, 0] }),
  squatBox: squat([['box', 54, 154, 44], ['bar', 'shB']], armsBack, { ...armsBackLean, hip: [92, 142] }),
  squatSumo: { v: 'f', a: { hip: [120, 112], foot: [156, 179], hand: [124, 114] }, b: { hip: [120, 142], foot: [156, 179], hand: [124, 144] }, props: [['kb', 'hand']], track: 'hip', off: [-44, 0] },
  squatJump: fig({ hip: [101, 143], t: -56, foot: [120, 179], arm: [120, 100] }, { hip: [120, 88], t: -90, foot: [118, 163], toe: 58, arm: [-70, -80] }, [], 'hip', { off: [-34, 0] }),
  hack: fig({ hip: [96, 110], t: -114, foot: [130, 174], toe: -20, arm: [40, -100] }, { hip: [110, 142], t: -114, foot: [130, 174], toe: -20, arm: [40, -100] }, [['rod', 60, 44, 118, 172], ['backpad'], ['padbar', 118, 184, 152, 172]], 'hip', { off: [-40, -6] }),
  pendulum: fig({ hip: [96, 110], t: -110, foot: [130, 174], toe: -18, arm: [40, -100] }, { hip: [104, 146], t: -96, foot: [130, 174], toe: -18, arm: [50, -90] }, [['lever', [40, 34], 'shB'], ['backpad'], ['padbar', 118, 184, 152, 172]], 'hip', { off: [-40, 0] }),
  legPress45: fig({ hip: [88, 158], t: -148, head: 14, foot: [136, 104], arm: [40, 60] }, { hip: [88, 158], t: -148, head: 14, foot: [115, 125], arm: [40, 60] }, [['rod', 120, 168, 200, 88], ['backpad'], ['sled', 'foot', -45], ['bench', 74, 172, 34]], 'foot', { off: [30, 18] }),
  legPressH: fig({ hip: [80, 140], t: -108, foot: [153, 134], arm: [70, 70] }, { hip: [80, 140], t: -108, foot: [122, 136], arm: [70, 70] }, [['backpad'], ['sled', 'foot', 0], ['bench', 62, 151, 40]], 'foot', { off: [6, 26] }),
  wallSit: fig({ hip: [88, 140], t: -90, leg: [2, 90], arm: [88, 60] }, undefined, [['wall', 68]], undefined, { iso: true }),
  sissy: fig({ hip: [110, 104], t: -90, leg: [90, 90], hand2: [150, 84], arm: [60, 10] }, { hip: [118, 127], t: -122, leg: [55, 145], toe: 40, hand2: [150, 84], arm: [30, -30] }, [['post', 154, 40]], 'knee', { off: [16, 6] }),
  legExt: fig({ ...seated, t: -98, leg: [2, 98], arm: [90, 70] }, { ...seated, t: -98, leg: [2, 6], arm: [90, 70] }, [seat, ['backpad'], ['shinpad', 1]], 'foot', { off: [14, 4] }),
  splitLunge: lunge([['db', 'hand']], { hand: [118, 116] }),
  lungeSmith: lunge([['rail', 'shB'], ['bar', 'shB']], armsBack),
  walkLunge: lunge([['db', 'hand']], { arm: [90, 88] }, { hip: [104, 104.4], t: -90, foot: [106, 179], foot2: [102, 179], toe2: 4 }),
  revLunge: lunge([['db', 'hand']], { arm: [90, 88] }, { hip: [134, 104.4], t: -90, foot: [146, 178], foot2: [128, 179], toe2: 4 }),
  bulgarian: fig({ hip: [114, 110], t: -84, foot: [142, 179], foot2: [66, 143], toe2: 160, arm: [90, 88] }, { hip: [108, 140], t: -72, foot: [142, 179], foot2: [66, 143], toe2: 160, arm: [90, 88] }, [['bench', 40, 149, 44], ['db', 'hand']], 'hip', { off: [-34, -10] }),
  stepUp: fig({ hip: [110, 106], t: -76, foot: [144, 156], foot2: [94, 178], toe2: 10, arm: [92, 88] }, { hip: [144, 82], t: -90, foot: [144, 156], foot2: [136, 154], arm: [92, 88] }, [['box', 120, 161, 60], ['db', 'hand']], 'hip', { off: [-34, -4] }),
  stepDown: fig({ hip: [130, 82], t: -90, foot: [130, 156], foot2: [146, 156], arm: [70, 10] }, { hip: [118, 104], t: -70, foot: [130, 156], foot2: [170, 172], arm: [40, 0] }, [['box', 88, 161, 60]], 'hip', { off: [-34, 0] }),
  /* ---- quadril ---- */
  hipThrust: fig(thrustA, thrustB, [benchL, ['bar', 'lap']], 'hip', { off: [34, -4] }),
  hipThrustSmith: fig(thrustA, thrustB, [benchL, ['rail', 'lap'], ['bar', 'lap']], 'hip', { off: [34, -4] }),
  hipThrustMachine: fig(thrustA, thrustB, [['padbar', 50, 152, 80, 136], ['post', 56, 150], ['lever', [186, 160], 'lap'], ['roller', 'lap', 0, 0, 7]], 'hip', { off: [34, 14] }),
  hipThrustSingle: fig({ ...thrustA, foot2: [150, 128] }, { ...thrustB, foot2: [152, 100] }, [benchL], 'hip', { off: [30, 14] }),
  bridge: fig(bridgeA, bridgeB, [['mat', 40, 150]], 'hip', { off: [0, -26] }),
  bridgeDb: fig({ ...bridgeA, hand: [122, 160] }, { ...bridgeB, hand: [116, 139] }, [['mat', 40, 150], ['dbh', 'lap']], 'hip', { off: [24, -20] }),
  kickCable: fig({ hip: [118, 104], t: -70, foot: [124, 177], foot2: [118, 179], hand: [160, 92] }, { hip: [118, 104], t: -66, foot: [68, 154], foot2: [118, 179], hand: [160, 92] }, [['cable', [196, 172], 'foot'], ['rod', 162, 92, 196, 92]], 'foot', { off: [-4, 18] }),
  kickMachine: fig({ hip: [112, 108], t: -46, foot: [128, 168], foot2: [112, 179], hand: [168, 92] }, { hip: [112, 108], t: -46, foot: [56, 146], foot2: [112, 179], hand: [168, 92] }, [['padbar', 138, 118, 162, 88], ['post', 152, 106], ['lever', [112, 108], 'foot']], 'foot', { off: [-6, 14] }),
  donkey: fig(quadA, { ...quadA, leg: [176, 266] }, [['mat', 40, 150]], 'foot', { off: [-14, 6] }),
  pullThrough: fig({ hip: [98, 112], t: -14, head: -8, foot: [120, 179], hand: [102, 142] }, { ...up, hand: [128, 108] }, [['cable', [24, 164], 'hand']], 'hip', { off: [-2, -28] }),
  abdMachine: fig({ hip: [120, 130], fs: 0.35, leg: [74, 92], hand: [146, 128] }, { hip: [120, 130], fs: 0.9, leg: [22, 80], hand: [146, 128] }, [['rod', 120, 92, 120, 150, 34], ['bench', 92, 139, 56], ['roller', 'knee', 8, 0], ['roller', 'knee2', -8, 0]], 'knee', { v: 'f', off: [10, -14] }),
  addMachine: fig({ hip: [120, 130], fs: 0.9, leg: [22, 80], hand: [146, 128] }, { hip: [120, 130], fs: 0.35, leg: [74, 92], hand: [146, 128] }, [['rod', 120, 92, 120, 150, 34], ['bench', 92, 139, 56], ['roller', 'knee', -8, 2], ['roller', 'knee2', 8, 2]], 'knee', { v: 'f', off: [12, -14] }),
  abdCable: fig({ hip: [120, 104], foot: [124, 177], foot2: [112, 179], arm: [80, 100], hand2: [62, 92] }, { hip: [118, 104], foot: [176, 158], foot2: [112, 179], arm: [80, 100], hand2: [62, 92] }, [['cable', [42, 172], 'foot'], ['rod', 42, 92, 66, 92]], 'foot', { v: 'f', off: [14, 4] }),
  abdLying: fig({ hip: [112, 166], t: 180, leg: [3, 3], leg2: [3, 3], arm: [40, 60], arm2: [182, 200] }, { hip: [112, 166], t: 180, leg: [-34, -34], leg2: [3, 3], arm: [40, 60], arm2: [182, 200] }, [['mat', 30, 170]], 'foot', { v: 'f', off: [10, 4] }),
  clam: fig({ hip: [112, 166], t: 180, leg: [14, 158], leg2: [6, 172], arm: [30, 70], arm2: [182, 200] }, { hip: [112, 166], t: 180, leg: [-42, 108], leg2: [6, 172], arm: [30, 70], arm2: [182, 200] }, [['mat', 30, 170], ['band', 'knee', 'knee2']], 'knee', { v: 'f', off: [14, 0] }),
  bandWalk: fig({ hip: [116, 112], foot: [130, 179], foot2: [102, 179], hand: [130, 96], elbow: 1 }, { hip: [124, 112], foot: [162, 179], foot2: [102, 179], hand: [138, 96], elbow: 1 }, [['band', 'knee', 'knee2']], 'foot', { v: 'f', off: [6, -14] }),
  /* ---- dobradiça / posterior ---- */
  rdlBar: hinge([['bar', 'hand']], [[128, 107], [128, 150]]),
  rdlDb: hinge([['db', 'hand']], [[128, 107], [129, 150]]),
  rdlSingle: fig({ ...up, foot2: [116, 178], hand: [124, 107] }, { hip: [114, 106], t: -4, head: -8, foot: [120, 179], foot2: [42, 98], hand: [154, 150] }, [['db', 'hand']], 'foot2', { off: [-6, -14] }),
  deadlift: fig({ hip: [92, 144], t: -28, head: -4, foot: [120, 179], hand: [129, 169] }, { ...up, hand: [128, 107] }, [['bar', 'hand']], 'hand', { off: [32, 0] }),
  deadliftSumo: fig({ hip: [98, 151], t: -41, foot: [122, 179], hand: [129, 169] }, { ...up, hand: [128, 107] }, [['bar', 'hand']], 'hand', { off: [32, 0] }),
  deadliftHex: fig({ hip: [94, 146], t: -40, foot: [120, 179], hand: [124, 162] }, { ...up, hand: [121, 107] }, [['bar', 'hand']], 'hand', { off: [32, 0] }),
  goodMorning: hinge([['bar', 'shB']], null, armsBack, { arm: [205, 10], hip: [97, 111] }),
  legCurlLying: fig({ hip: [106, 130], t: 0, head: -6, leg: [180, 180], arm: [70, 10] }, { hip: [106, 130], t: 0, head: -6, leg: [178, 284], arm: [70, 10] }, [['bench', 72, 140, 100], ['shinpad', -1]], 'foot', { off: [-14, 0] }),
  legCurlSeated: fig({ ...seated, t: -102, leg: [2, 6], arm: [70, 30] }, { ...seated, t: -102, leg: [2, 104], arm: [70, 30] }, [seat, ['backpad'], ['shinpad', -1], ['roller', 'knee', -6, -11, 6]], 'foot', { off: [14, 4] }),
  legCurlStanding: fig({ hip: [116, 104], t: -76, leg: [92, 94], foot2: [116, 179], hand: [158, 90] }, { hip: [116, 104], t: -76, leg: [92, 184], foot2: [116, 179], hand: [158, 90] }, [['post', 162, 60], ['shinpad', -1]], 'foot', { off: [-14, 6] }),
  nordic: fig({ hip: [90, 141], t: -90, leg: [90, 180], arm: [70, -60] }, { hip: [118, 153], t: -40, leg: [138, 180], arm: [70, -30] }, [['mat', 40, 150], ['roller', 'foot', 2, -9, 6]], 'sh', { off: [12, -14] }),
  ballCurl: fig({ hip: [112, 156], t: 160, foot: [178, 143], hand: [118, 178] }, { hip: [112, 150], t: 152, foot: [146, 143], hand: [118, 178] }, [['ballj', 'foot', 0, 22, 18]], 'foot', { off: [0, -20] }),
  swing: fig({ hip: [96, 114], t: -14, head: -10, foot: [120, 179], hand: [106, 140] }, { ...up, hand: [166, 62] }, [['kb', 'hand']], 'hand', { off: [18, 12] }),
  /* ---- panturrilha ---- */
  calfStand: fig({ ...up, arm: [60, -80] }, { hip: [122, 93], t: -90, foot: [122.5, 168], toe: 42, arm: [60, -80] }, [['lever', [40, 40], 'shB'], ['roller', 'shB', 2, -2, 6]], 'hip', { off: [-30, 0] }),
  calfSmith: fig({ ...up, ...armsBack }, { hip: [122, 93], t: -90, foot: [122.5, 168], toe: 42, ...armsBack }, [['rail', 'shB'], ['bar', 'shB']], 'hip', { off: [-34, 0] }),
  calfDb: fig({ ...up, arm: [90, 88] }, { hip: [122, 93], t: -90, foot: [122.5, 168], toe: 42, arm: [90, 88] }, [['db', 'hand']], 'hip', { off: [-34, 0] }),
  calfSingle: fig({ hip: [118, 90], t: -90, foot: [118, 165], toe: -16, leg2: [88, 150], hand: [160, 60] }, { hip: [122, 79], t: -90, foot: [124, 152], toe: 40, leg2: [88, 150], hand: [160, 60] }, [['box', 122, 166, 44], ['post', 164, 40]], 'hip', { off: [-34, 0] }),
  calfSeated: fig({ hip: [88, 142], t: -90, foot: [126, 175], toe: -8, hand: [122, 128] }, { hip: [88, 142], t: -90, foot: [128, 166], toe: 38, hand: [122, 122] }, [['bench', 68, 152, 40], ['lever', [184, 150], 'knee'], ['roller', 'knee', 0, -11, 7]], 'knee', { off: [26, -10] }),
  calfPress: fig({ hip: [88, 158], t: -148, head: 14, foot: [138, 104], toe: -152, arm: [40, 60] }, { hip: [88, 158], t: -148, head: 14, foot: [138, 104], toe: -104, arm: [40, 60] }, [['rod', 120, 168, 200, 88], ['backpad'], ['sled', 'foot', -45], ['bench', 74, 172, 34]], 'toe', { off: [4, -10] }),
  tibial: fig({ hip: [102, 105], t: -92, foot: [116, 178], toe: 2, arm: [92, 86] }, { hip: [102, 105], t: -92, foot: [116, 178], toe: -34, arm: [92, 86] }, [['wall', 78]], 'toe', { off: [10, -4] }),
  /* ---- costas ---- */
  pullUp: { v: 'b', a: { hip: [120, 108], leg: [86, 92], hand: [150, 22], elbow: -1 }, b: { hip: [120, 80], leg: [86, 92], hand: [150, 22], elbow: -1 }, props: [['fix', 120, 20]], track: 'hip', off: [-44, 0] },
  chinUp: { v: 'b', a: { hip: [120, 108], leg: [86, 92], hand: [136, 21], elbow: -1 }, b: { hip: [120, 80], leg: [86, 92], hand: [136, 21], elbow: -1 }, props: [['fix', 120, 19]], track: 'hip', off: [-44, 0] },
  pullUpAssist: fig({ hip: [116, 112], t: -90, leg: [80, 180], hand: [122, 24] }, { hip: [112, 84], t: -84, leg: [80, 180], hand: [122, 24] }, [['fix', 122, 22], ['post', 176, 16], ['rod', 122, 22, 176, 22], ['lever', [176, 160], 'knee'], ['roller', 'knee', -6, 8, 6]], 'hip', { off: [-32, 0] }),
  pulldown: { v: 'b', a: { hip: [120, 134], fs: 0.3, leg: [80, 92], hand: [156, 50], elbow: -1 }, b: { hip: [120, 134], fs: 0.3, leg: [80, 92], hand: [156, 82], elbow: -1 }, props: [['bench', 98, 144, 44], ['handbar', 48]], track: 'hand', off: [24, 0] },
  pulldownClose: fig({ ...seated, t: -98, hand: [110, 54] }, { ...seated, t: -104, hand: [110, 90] }, [seat, ['cable', [116, 14], 'hand'], ['roller', 'knee', -6, -11, 6]], 'hand', { off: [24, 0] }),
  pulldownSingle: fig({ ...seated, t: -96, hand: [112, 54], arm2: [80, 60] }, { ...seated, t: -98, hand: [104, 92], arm2: [80, 60] }, [seat, ['cable', [120, 14], 'hand']], 'hand', { off: [24, 0] }),
  straightArm: fig({ hip: [106, 107], t: -66, foot: [116, 179], arm: [-22, -16] }, { hip: [106, 107], t: -72, foot: [116, 179], arm: [80, 84] }, [['cable', [196, 26], 'hand']], 'hand', { off: [14, 4] }),
  rowBar: fig({ hip: [98, 112], t: -22, head: -6, foot: [118, 179], hand: [140, 142] }, { hip: [98, 112], t: -22, head: -6, foot: [118, 179], hand: [124, 114] }, [['bar', 'hand']], 'hand', { off: [30, 8] }),
  rowT: fig({ hip: [98, 114], t: -26, head: -6, foot: [118, 179], hand: [140, 141] }, { hip: [98, 114], t: -26, head: -6, foot: [118, 179], hand: [126, 113] }, [['lever', [30, 178], 'hand'], ['bar', 'hand']], 'hand', { off: [30, 8] }),
  rowSingle: fig({ hip: [96, 116], t: -8, head: -6, foot: [84, 179], leg2: [80, 180], hand2: [152, 150], hand: [140, 156] }, { hip: [96, 116], t: -10, head: -6, foot: [84, 179], leg2: [80, 180], hand2: [152, 150], hand: [120, 122] }, [['bench', 70, 157, 100], ['db', 'hand']], 'hand', { off: [-2, 20] }),
  rowCable: fig({ hip: [90, 146], t: -84, foot: [156, 152], hand: [138, 112] }, { hip: [90, 146], t: -96, foot: [156, 152], hand: [104, 120] }, [['bench', 68, 157, 48], ['cable', [200, 116], 'hand'], ['padbar', 168, 134, 168, 168]], 'hand', { off: [0, -18] }),
  rowMachine: fig({ ...seated, t: -86, hand: [146, 104] }, { ...seated, t: -88, hand: [116, 110] }, [seat, ['padbar', 121, 104, 121, 128], ['post', 121, 126], ['lever', [152, 40], 'hand']], 'hand', { off: [0, 18] }),
  rowIncline: fig({ hip: [90, 130], t: -38, head: -4, foot: [70, 178], toe: 40, hand: [126, 150] }, { hip: [90, 130], t: -38, head: -4, foot: [70, 178], toe: 40, hand: [106, 122] }, [['incl', 92, 144, 60, -38, 0], ['db', 'hand']], 'hand', { off: [24, 8] }),
  rowInverted: fig({ hip: [133, 158.5], t: 200.6, foot: [203, 178], toe: -70, hand: [99, 97] }, { hip: [139, 141], t: 210, foot: [203, 178], toe: -70, hand: [99, 97] }, [['fix', 99, 95], ['post', 99, 95]], 'hip', { off: [4, -24] }),
  rowBand: fig({ hip: [112, 105], t: -90, foot: [120, 179], hand: [158, 80] }, { hip: [112, 105], t: -92, foot: [120, 179], hand: [124, 84] }, [['post', 206, 40], ['band', [206, 82], 'hand']], 'hand', { off: [0, 18] }),
  pullover: fig({ ...supine, arm: [-92, -92] }, { ...supine, arm: [-172, -178] }, [bench, ['dbv', 'hand']], 'hand', { off: [-8, -14] }),
  backExt: fig({ hip: [112, 118], t: 52, foot: [66, 176], arm: [150, 20] }, { hip: [112, 118], t: -50, foot: [66, 176], arm: [48, -80] }, [['padbar', 104, 138, 126, 122], ['rod', 70, 184, 116, 132], ['roller', 'foot', -8, -4, 5.5]], 'sh', { off: [18, 0] }),
  superman: fig({ hip: [104, 172], t: 1, foot: [30, 178], toe: 170, arm: [2, 2] }, { hip: [104, 172], t: -12, arch: 4, foot: [32, 160], toe: 170, arm: [-14, -14] }, [['mat', 20, 200]], 'hand', { off: [6, -14] }),
  shrug: { v: 'f', a: { hip: [120, 104], foot: [128, 179], arm: [84, 86] }, b: { hip: [120, 104], foot: [128, 179], arm: [84, 86], lift: 8 }, props: [['db']], track: 'shR', off: [26, 0] } as unknown as Fig,
  /* ---- peito ---- */
  benchBar: press([bench, ['bar', 'hand']]), benchDb: press([bench, ['db', 'hand']]),
  benchClose: fig({ ...supine, hand: [84, 85] }, { ...supine, hand: [98, 122] }, [bench, ['bar', 'hand']], 'hand', { off: [28, 0] }),
  benchFloor: fig({ hip: [128, 173], t: 180, foot: [164, 179], hand: [84, 127] }, { hip: [128, 173], t: 180, foot: [164, 179], hand: [96, 152] }, [['mat', 40, 150], ['db', 'hand']], 'hand', { off: [26, 0] }),
  inclineBar: ipress([inclBench, ['bar', 'hand']]), inclineDb: ipress([inclBench, ['db', 'hand']]), inclineSmith: ipress([inclBench, ['rail', 'hand'], ['bar', 'hand']]),
  decline: fig({ hip: [126, 126], t: 164, foot: [172, 150], hand: [82, 93] }, { hip: [126, 126], t: 164, foot: [172, 150], hand: [92, 129] }, [['padbar', 144, 131, 64, 153], ['post', 78, 150], ['post', 136, 134], ['roller', 'foot', -2, -9], ['bar', 'hand']], 'hand', { off: [28, 0] }),
  chestMachine: fig({ ...seated, t: -96, hand: [112, 108] }, { ...seated, t: -96, hand: [138, 104] }, [seat, ['backpad'], ['lever', [146, 34], 'hand']], 'hand', { off: [6, 18] }),
  flyDb: { v: 'f', top: true, a: { hip: [120, 112], leg: [74, 96], hand: [180, 64], elbow: 1 }, b: { hip: [120, 112], leg: [74, 96], hand: [126, 72], elbow: 1 }, props: [['topbench'], ['dbv', 'hand', 'hand2']], track: 'hand', off: [4, -18] },
  pecDeck: { v: 'f', a: { hip: [120, 134], fs: 0.3, leg: [80, 92], hand: [178, 84], elbow: 1 }, b: { hip: [120, 134], fs: 0.3, leg: [80, 92], hand: [127, 92], elbow: 1 }, props: [['rod', 120, 80, 120, 146, 32], ['bench', 98, 144, 44], ['lever', [150, 26], 'hand'], ['lever', [90, 26], 'hand2']], track: 'hand', off: [4, 20] },
  crossHigh: { v: 'f', a: { hip: [120, 104], foot: [130, 179], hand: [174, 52], elbow: 1 }, b: { hip: [120, 104], foot: [130, 179], hand: [126, 104], elbow: -1 }, props: [['cable2', [208, 18]]], track: 'hand', off: [12, 12] },
  crossLow: { v: 'f', a: { hip: [120, 104], foot: [130, 179], hand: [164, 96], elbow: -1 }, b: { hip: [120, 104], foot: [130, 179], hand: [126, 62], elbow: -1 }, props: [['cable2', [208, 172]]], track: 'hand', off: [16, -6] },
  pushUp: fig(plankHi.a, plankHi.b, [], 'sh', { off: [28, 0] }),
  pushUpKnee: fig({ hip: [98.6, 158.4], t: -31, leg: [149, 198], hand: [142, 180] }, { hip: [103, 170], t: -11, leg: [168, 200], hand: [142, 180] }, [['mat', 30, 150]], 'sh', { off: [28, 0] }),
  pushUpIncline: fig({ hip: [112, 122], t: -43, foot: [58, 174], toe: 46, hand: [158, 138] }, { hip: [120, 132], t: -30, foot: [58, 174], toe: 52, hand: [158, 138] }, [['bench', 138, 143, 60]], 'sh', { off: [-8, -30] }),
  dips: fig({ hip: [116, 108], t: -84, leg: [92, 165], hand: [126, 111] }, { hip: [106, 136], t: -68, leg: [92, 165], hand: [126, 111] }, [['rod', 104, 114, 172, 114], ['post', 168, 114]], 'sh', { off: [30, 0] }),
  /* ---- ombros ---- */
  ohpBar: ohpF([['bar', 'hand']]), ohpDb: ohpF([['bench', 98, 144, 44], ['dbh', 'hand', 'hand2']], true),
  ohpMachine: ohpF([['rod', 120, 80, 120, 146, 32], ['bench', 98, 144, 44], ['lever', [196, 60], 'hand'], ['lever', [44, 60], 'hand2']], true),
  arnold: ohpF([['bench', 98, 144, 44], ['dbh', 'hand', 'hand2']], true, [130, 58]),
  lateral: lat([['dbh', 'hand', 'hand2']]),
  lateralCable: fig({ hip: [120, 104], foot: [128, 179], arm: [86, 92], hand2: [62, 88] }, { hip: [120, 104], foot: [128, 179], arm: [4, -2], hand2: [62, 88] }, [['cable', [42, 172], 'hand'], ['rod', 42, 88, 66, 88]], 'hand', { v: 'f', off: [10, 4] }),
  lateralMachine: fig({ hip: [120, 134], fs: 0.3, leg: [80, 92], arm: [78, 60] }, { hip: [120, 134], fs: 0.3, leg: [80, 92], arm: [4, 60] }, [['rod', 120, 80, 120, 146, 32], ['bench', 98, 144, 44], ['roller', 'elbow', 7, -2], ['roller', 'elbow2', -7, -2]], 'elbow', { v: 'f', off: [16, -6] }),
  frontRaise: fig({ ...up, arm: [88, 86] }, { ...up, arm: [-2, -4] }, [['db', 'hand']], 'hand', { off: [10, 6] }),
  rearFly: { v: 'b', top: true, a: { hip: [120, 112], leg: [84, 90], hand: [128, 76], elbow: 1 }, b: { hip: [120, 112], leg: [84, 90], hand: [180, 62], elbow: 1 }, props: [['dbv', 'hand', 'hand2']], track: 'hand', off: [4, -18] },
  rearMachine: { v: 'b', a: { hip: [120, 134], fs: 0.3, leg: [80, 92], hand: [132, 88], elbow: 1 }, b: { hip: [120, 134], fs: 0.3, leg: [80, 92], hand: [180, 86], elbow: 1 }, props: [['bench', 98, 144, 44], ['lever', [150, 26], 'hand'], ['lever', [90, 26], 'hand2']], track: 'hand', off: [4, 20] },
  facePull: fig({ hip: [112, 105], t: -92, foot: [120, 179], foot2: [98, 178], hand: [156, 58] }, { hip: [110, 105], t: -94, foot: [120, 179], foot2: [98, 178], hand: [124, 46], elbow: 1 }, [['cable', [204, 50], 'hand']], 'hand', { off: [4, -16] }),
  uprightRow: { v: 'f', a: { hip: [120, 104], foot: [128, 179], hand: [130, 106], elbow: 1 }, b: { hip: [120, 104], foot: [128, 179], hand: [131, 72], elbow: 1 }, props: [['smallbar', 'hand']], track: 'hand', off: [-46, 0] },
  landmine: fig({ hip: [112, 107], t: -82, foot: [128, 179], foot2: [92, 176], toe2: 30, hand: [136, 72], arm2: [92, 80] }, { hip: [116, 106], t: -74, foot: [128, 179], foot2: [92, 176], toe2: 30, hand: [164, 34], arm2: [92, 80] }, [['lever', [214, 180], 'hand'], ['plate', 'hand']], 'hand', { off: [-20, -8] }),
  extRot: { v: 'f', a: { hip: [120, 104], foot: [128, 179], free: [[139, 84], [116, 88]], arm2: [96, 92] }, b: { hip: [120, 104], foot: [128, 179], free: [[139, 84], [164, 82]], arm2: [96, 92] }, props: [['cable', [42, 88], 'hand']], track: 'hand', off: [0, 18] },
  pike: fig({ hip: [106, 110], t: 44, foot: [74, 176], toe: 60, hand: [150, 180] }, { hip: [116, 121], t: 52, foot: [74, 176], toe: 60, hand: [150, 180] }, [], 'sh', { off: [28, -4] }),
  /* ---- braços ---- */
  curlBar: curl([['bar', 'hand']]), curlEz: curl([['smallbar', 'hand']]), curlDb: curl([['db', 'hand']]), curlHammer: curl([['dbh', 'hand']]),
  curlAlt: fig({ ...up, arm: [93, 84], arm2: [88, -62] }, { ...up, arm: [88, -62], arm2: [93, 84] }, [['db', 'hand'], ['db', 'hand2']], 'hand', { off: [18, 0] }),
  curlCable: curl([['cable', [176, 172], 'hand']]),
  curlIncline: fig({ hip: [116, 148], t: -128, foot: [156, 179], arm: [94, 86] }, { hip: [116, 148], t: -128, foot: [156, 179], arm: [96, -48] }, [['incl', 120, 159, 64, -128, 24], ['db', 'hand']], 'hand', { off: [18, 4] }),
  preacher: fig({ hip: [88, 141], t: -78, leg: [6, 88], arm: [44, 40] }, { hip: [88, 141], t: -78, leg: [6, 88], arm: [44, -92] }, [['bench', 68, 151, 40], ['padbar', 104, 112, 132, 138], ['post', 126, 134], ['smallbar', 'hand']], 'hand', { off: [18, 0] }),
  concentration: fig({ hip: [90, 141], t: -46, head: 10, foot: [134, 179], hand2: [118, 128], arm: [78, 84] }, { hip: [90, 141], t: -46, head: 10, foot: [134, 179], hand2: [118, 128], arm: [78, -66] }, [['bench', 66, 151, 48], ['db', 'hand']], 'hand', { off: [22, 0] }),
  curlMachine: fig({ hip: [88, 141], t: -78, leg: [6, 88], arm: [44, 36] }, { hip: [88, 141], t: -78, leg: [6, 88], arm: [44, -88] }, [['bench', 68, 151, 40], ['padbar', 104, 112, 132, 138], ['post', 126, 134], ['lever', [113, 116], 'hand']], 'hand', { off: [18, 0] }),
  pushdown: fig({ hip: [108, 105], t: -82, foot: [114, 179], arm: [88, -36] }, { hip: [108, 105], t: -82, foot: [114, 179], arm: [88, 80] }, [['cable', [150, 18], 'hand']], 'hand', { off: [18, 0] }),
  ohExtDb: fig({ hip: [110, 105], t: -90, foot: [112, 179], arm: [-82, 118] }, { hip: [110, 105], t: -90, foot: [112, 179], arm: [-86, 272] }, [['dbv', 'hand']], 'hand', { off: [-14, 0] }),
  ohExtCable: fig({ hip: [116, 106], t: -62, foot: [134, 179], foot2: [96, 176], toe2: 30, arm: [-52, 158] }, { hip: [116, 106], t: -62, foot: [134, 179], foot2: [96, 176], toe2: 30, arm: [-52, 312] }, [['cable', [30, 60], 'hand']], 'hand', { off: [0, -14] }),
  skull: fig({ ...supine, arm: [-94, -90] }, { ...supine, arm: [-102, -196] }, [bench, ['smallbar', 'hand']], 'hand', { off: [-12, -8] }),
  triKick: fig({ hip: [98, 114], t: -14, head: -6, foot: [116, 179], arm: [172, 86] }, { hip: [98, 114], t: -14, head: -6, foot: [116, 179], arm: [172, 174] }, [['db', 'hand']], 'hand', { off: [-10, 10] }),
  benchDip: fig({ hip: [98, 137], t: -104, foot: [164, 178], toe: -60, hand: [84, 139] }, { hip: [99, 161], t: -102, foot: [164, 178], toe: -60, hand: [84, 139] }, [['bench', 36, 143, 52]], 'hip', { off: [24, -4] }),
  pushUpDiamond: fig(plankHi.a, plankHi.b, [], 'sh', { off: [28, 0] }),
  wristCurl: fig({ hip: [90, 141], t: -58, foot: [132, 179], arm: [66, 8] }, { hip: [90, 141], t: -58, foot: [132, 179], arm: [66, -8] }, [['bench', 66, 151, 48], ['db', 'hand']], 'hand', { off: [18, 0] }),
  /* ---- abdômen ---- */
  crunch: fig({ hip: [122, 173], t: 180, foot: [158, 179], arm: [252, 160] }, { hip: [122, 173], t: 202, arch: -4, foot: [158, 179], arm: [276, 184] }, [['mat', 40, 150]], 'sh', { off: [-4, -18] }),
  crunchMachine: fig({ ...seated, t: -96, arm: [-30, -140] }, { ...seated, t: -62, arch: -5, arm: [10, -100] }, [seat, ['backpad'], ['lever', [150, 34], 'hand']], 'sh', { off: [16, -18] }),
  crunchCable: fig({ hip: [92, 143], t: -66, leg: [88, 180], arm: [10, -120] }, { hip: [92, 143], t: 4, arch: -7, leg: [88, 180], arm: [70, -20] }, [['mat', 40, 150], ['cable', [188, 16], 'hand']], 'sh', { off: [18, 0] }),
  legRaise: fig({ hip: [118, 173], t: 180, leg: [-3, -3], hand: [118, 178] }, { hip: [118, 173], t: 180, leg: [-84, -86], hand: [118, 178] }, [['mat', 40, 160]], 'foot', { off: [10, -8] }),
  hangRaise: fig({ hip: [116, 104], t: -91, leg: [90, 112], hand: [118, 15] }, { hip: [114, 104], t: -94, leg: [-14, 76], hand: [118, 15] }, [['fix', 118, 13]], 'knee', { off: [14, 4] }),
  reverseCrunch: fig({ hip: [124, 173], t: 180, leg: [-82, 14], hand: [124, 178] }, { hip: [118, 162], t: 163, arch: -4, leg: [-128, -34], hand: [124, 178] }, [['mat', 40, 150]], 'knee', { off: [6, -16] }),
  plank: fig({ hip: [100, 161], t: -9, foot: [26, 174], toe: 66, arm: [90, 2] }, undefined, [['mat', 14, 180]], undefined, { iso: true }),
  sidePlank: { v: 'f', a: { hip: [116, 151], t: 195, leg: [16, 16], leg2: [15, 15], arm: [-78, -80], arm2: [92, 170] }, props: [['mat', 30, 170]], iso: true },
  deadBug: fig({ hip: [122, 173], t: 180, arm: [-88, -90], arm2: [-88, -90], leg: [-88, 2], leg2: [-88, 2] }, { hip: [122, 173], t: 180, arm: [-88, -90], arm2: [-168, -172], leg: [-14, -8], leg2: [-88, 2] }, [['mat', 40, 160]], 'foot', { off: [6, -14] }),
  birdDog: fig(quadA, { ...quadA, arm2: [-8, -8], leg: [182, 184] }, [['mat', 30, 160]], 'foot', { off: [-6, -18] }),
  bicycle: fig({ hip: [118, 173], t: 200, arch: -4, arm: [276, 184], leg: [-112, 22], leg2: [-14, -10] }, { hip: [118, 173], t: 200, arch: -4, arm: [276, 184], leg: [-14, -10], leg2: [-112, 22] }, [['mat', 40, 160]], 'foot', { off: [6, -14] }),
  russian: { v: 'f', a: { hip: [120, 160], leg: [-46, 78], hand: [158, 138], hand2: [152, 136], elbow: 1, elbow2: 1 }, b: { hip: [120, 160], leg: [-46, 78], hand: [88, 136], hand2: [82, 138], elbow: -1, elbow2: -1 }, props: [['mat', 50, 140], ['ballj', 'hand', 0, 0, 0]], track: 'hand', off: [0, -24] },
  pallof: { v: 'f', a: { hip: [120, 104], foot: [130, 179], free: [[141, 86], [123, 84]] }, b: { hip: [120, 104], foot: [130, 179], free: [[133, 74], [122, 68]] }, props: [['cable', [42, 80], 'hand2']], track: 'hand', off: [30, 0] },
  abWheel: fig({ hip: [88, 142], t: -24, arch: -3, leg: [86, 180], hand: [140, 174] }, { hip: [122, 159], t: 0, leg: [147, 180], hand: [206, 174] }, [['mat', 40, 90], ['wheel']], 'hand', { off: [-6, -24] }),
  climber: fig({ ...plankHi.a, foot2: [116, 166], toe2: 60 }, { ...plankHi.a, foot: [116, 166], foot2: [32, 174], toe2: 66 }, [], 'foot', { off: [0, 0] }),
  hollow: fig({ hip: [116, 172], t: 194, arch: -4, leg: [-12, -12], arm: [196, 198] }, undefined, [['mat', 20, 190]], undefined, { iso: true }),
  /* ---- cardio ---- */
  walk: stride(0, [['tread', 0]], false), walkIncline: stride(16, [['tread', 16]], false), run: stride(0, [['tread', 0]], true), runOut: stride(0, [], true), walkOut: stride(0, [], false),
  bike: fig({ hip: [100, 102], t: -48, foot: [122, 172], foot2: [122, 144], hand: [154, 88] }, { hip: [100, 102], t: -48, foot: [122, 144], foot2: [122, 172], hand: [154, 88] }, [['bike']]),
  elliptical: fig({ hip: [116, 98], t: -88, foot: [144, 166], foot2: [96, 162], hand: [146, 78], hand2: [158, 80] }, { hip: [116, 98], t: -88, foot: [96, 162], foot2: [144, 166], hand: [158, 80], hand2: [146, 78] }, [['ellip']]),
  stairs: fig({ hip: [108, 86], t: -80, foot: [126, 149], foot2: [98, 160], toe2: 30, hand: [150, 72] }, { hip: [112, 84], t: -80, foot: [100, 158], toe: 30, foot2: [128, 149], hand: [150, 72] }, [['stairs']]),
  rower: fig({ hip: [112, 148], t: -62, foot: [152, 154], hand: [174, 128] }, { hip: [80, 148], t: -112, foot: [152, 154], hand: [90, 122] }, [['rower']], 'hand', { off: [0, -20] }),
  jumpRope: { v: 'f', a: { hip: [120, 105], foot: [126, 179], hand: [156, 98], elbow: 1 }, b: { hip: [120, 95], foot: [126, 168], hand: [156, 90], elbow: 1 }, props: [['rope']], track: 'hip', off: [-60, 0] },
  jumpingJack: { v: 'f', a: { hip: [120, 104], foot: [126, 179], arm: [80, 84] }, b: { hip: [120, 110], foot: [156, 179], arm: [-62, -72] }, props: [], track: 'hand', off: [8, 0] },
  burpee: fig({ ...plankHi.a }, { hip: [120, 86], t: -90, foot: [118, 161], toe: 58, hand: [124, 0] }, [], 'hip', { off: [-26, -10] }),
  /* ---- mobilidade ---- */
  catCow: fig({ ...quadA, arch: -9, head: 40 }, { ...quadA, arch: 7, head: -34 }, [['mat', 40, 150]], undefined),
  hipFlexor: fig({ hip: [108, 142], t: -90, foot: [146, 179], leg2: [112, 180], toe2: 170, arm: [70, -10] }, { hip: [122, 150], t: -92, foot: [146, 179], leg2: [136, 180], toe2: 170, arm: [70, -10] }, [['mat', 50, 120]], 'hip', { off: [0, -20] }),
  hamStretch: fig({ hip: [84, 170], t: -92, leg: [4, 4], hand: [110, 160] }, { hip: [84, 170], t: -46, arch: -3, leg: [4, 4], hand: [150, 168] }, [['mat', 50, 130]], 'sh', { off: [16, -8] }),
  figure4: fig({ hip: [114, 173], t: 180, leg: [-72, 172], leg2: [-60, 60], hand: [126, 150] }, { hip: [114, 173], t: 180, leg: [-104, 160], leg2: [-96, 20], hand: [112, 142] }, [['mat', 40, 150]], 'knee2', { off: [20, -4] }),
  butterfly: { v: 'f', a: { hip: [120, 166], leg: [-14, 160], hand: [128, 176], elbow: -1 }, b: { hip: [120, 166], leg: [8, 170], hand: [128, 176], elbow: -1 }, props: [['mat', 50, 140]], track: 'knee', off: [16, 0] },
  calfWall: fig({ hip: [112, 112], t: -76, foot: [138, 179], foot2: [74, 176], hand: [178, 78] }, { hip: [122, 114], t: -70, foot: [138, 179], foot2: [74, 176], hand: [178, 78] }, [['wall', 181]], 'hip', { off: [-6, -26] }),
  pecWall: { v: 'f', a: { hip: [112, 104], foot: [122, 179], arm: [0, -90], arm2: [96, 92] }, b: { hip: [108, 104], t: -94, foot: [122, 179], arm: [-4, -88], arm2: [96, 92] }, props: [['wall', 156]], iso: true },
  childPose: fig({ hip: [84, 158], t: 14, arch: -4, leg: [32, 180], arm: [4, 6], toe: 176, toe2: 176 }, undefined, [['mat', 40, 160]], undefined, { iso: true }),
  cobra: fig({ hip: [104, 173], t: -4, leg: [178, 178], toe: 170, hand: [140, 178] }, { hip: [104, 173], t: -44, arch: 6, leg: [178, 178], toe: 170, head: -14, hand: [140, 178] }, [['mat', 20, 180]], 'sh', { off: [18, 0] }),
  thoracic: fig({ ...quadA, arm: [70, -160] }, { ...quadA, arm: [-88, 40], head: -20 }, [['mat', 40, 150]], 'elbow', { off: [14, 0] }),
  worldGreatest: fig({ hip: [104, 146], t: -30, foot: [142, 179], foot2: [36, 172], toe2: 60, hand: [150, 178], hand2: [152, 178] }, { hip: [104, 146], t: -34, foot: [142, 179], foot2: [36, 172], toe2: 60, hand: [143, 75], hand2: [152, 178] }, [['mat', 20, 180]], undefined),
  ankleWall: fig({ hip: [112, 132], t: -84, foot: [150, 179], toe: 0, leg2: [96, 180], toe2: 170, hand: [176, 100] }, { hip: [126, 140], t: -80, foot: [150, 179], toe: 0, leg2: [110, 180], toe2: 170, hand: [180, 100] }, [['wall', 186]], 'knee', { off: [0, -18] }),
  quadStretch: fig({ hip: [116, 104], t: -90, leg: [94, 258], leg2: [87, 92], hand: [100, 104], hand2: [152, 74] }, undefined, [['post', 156, 30]], undefined, { iso: true }),
  shoulderCross: { v: 'f', a: { hip: [120, 104], foot: [128, 179], arm: [176, 178], hand2: [118, 66], elbow2: 1 }, props: [], iso: true },
  triStretch: { v: 'b', a: { hip: [120, 104], foot: [128, 179], free: [[140, 34], [124, 54]], hand2: [136, 32], elbow2: 1 }, props: [], iso: true },
  deepSquat: fig({ hip: [98, 154], t: -66, head: 6, foot: [118, 179], arm: [40, -40] }, undefined, [], undefined, { iso: true }),
  neckTilt: { v: 'f', a: { hip: [120, 104], foot: [128, 179], arm: [86, 90] }, b: { hip: [120, 104], foot: [128, 179], arm: [86, 90], head: 26 }, props: [], track: 'head', off: [0, -20] },
};

/* ==========================================================================
   AXIS by PVA — Official ISU Scale of Values (SOV) & Biomechanics Dataset
   ========================================================================== */

window.AXIS_DATA = {
  jumps: [
    {
      code: 'A',
      name: 'Axel',
      displayName: 'Axel (A) (Edge Jump)',
      type: 'edge',
      typeLabel: 'EDGE JUMP',
      rangeLabel: '1A – 4A',
      takeoff: 'Forward Outside Edge',
      takeoffShort: 'Left Forward Outside (LFO)',
      landingShort: 'Right Back Outside (RBO)',
      edgeSensitive: false,
      extraHalfRev: true,
      description:
        'The most prestigious and recognizable figure skating jump. Because it takes off facing forward, an Axel requires an extra half-revolution to land backward.',
      tip: 'Key technique: Step up and through with the free knee while maintaining a strong left forward outside edge. Do not drop the right hip.',
      bv: { 1: 1.1, 2: 3.3, 3: 8.0, 4: 12.5 },
      biomechanics: {
        1: { heightCm: 36, lengthM: 1.85 },
        2: { heightCm: 54, lengthM: 2.65 },
        3: { heightCm: 66, lengthM: 3.25 },
        4: { heightCm: 76, lengthM: 3.85 }
      },
      iceTrack: {
        entryPath: 'M 36 108 Q 88 94 128 66',
        entryLabel: 'LFO Entry (Fwd)',
        toePick: null,
        airPath: 'M 128 66 Q 195 36 254 68',
        landingPath: 'M 254 68 Q 294 94 334 114',
        landingLabel: 'RBO Landing (Back)'
      }
    },
    {
      code: 'Lz',
      name: 'Lutz',
      displayName: 'Lutz (Lz) (Toe Pick Jump)',
      type: 'toe',
      typeLabel: 'TOE PICK JUMP',
      rangeLabel: '1Lz – 4Lz',
      takeoff: 'Backward Outside Edge (with toe tap)',
      takeoffShort: 'Left Back Outside (LBO) + R Toe Pick',
      landingShort: 'Right Back Outside (RBO)',
      edgeSensitive: true,
      extraHalfRev: false,
      description:
        "A counter-rotational toe jump taking off from a deep backward outside edge and assisted by the opposite toe pick. Prone to 'flutz' (dropping to inside edge).",
      tip: 'Counter the natural body rotation by keeping upper body facing opposite the curve until the moment of the toe tap.',
      bv: { 1: 0.6, 2: 2.1, 3: 5.9, 4: 11.5 },
      biomechanics: {
        1: { heightCm: 34, lengthM: 1.75 },
        2: { heightCm: 50, lengthM: 2.45 },
        3: { heightCm: 64, lengthM: 3.10 },
        4: { heightCm: 74, lengthM: 3.65 }
      },
      iceTrack: {
        entryPath: 'M 32 42 Q 86 42 128 68',
        entryLabel: 'LBO Counter-Curve',
        toePick: { x: 128, y: 68 },
        airPath: 'M 128 68 Q 192 34 252 70',
        landingPath: 'M 252 70 Q 290 96 332 116',
        landingLabel: 'RBO Landing'
      }
    },
    {
      code: 'F',
      name: 'Flip',
      displayName: 'Flip (F) (Toe Pick Jump)',
      type: 'toe',
      typeLabel: 'TOE PICK JUMP',
      rangeLabel: '1F – 4F',
      takeoff: 'Backward Inside Edge (with toe tap)',
      takeoffShort: 'Left Back Inside (LBI) + R Toe Pick',
      landingShort: 'Right Back Outside (RBO)',
      edgeSensitive: true,
      extraHalfRev: false,
      description:
        'Takes off from a backward inside edge with a toe pick assist. Skaters usually enter from a forward inside three-turn or mohawk turn.',
      tip: "Maintain a clean inside edge lean right into the pick without flattening the blade (avoiding a 'lip').",
      bv: { 1: 0.5, 2: 1.8, 3: 5.3, 4: 11.0 },
      biomechanics: {
        1: { heightCm: 33, lengthM: 1.70 },
        2: { heightCm: 48, lengthM: 2.35 },
        3: { heightCm: 62, lengthM: 3.00 },
        4: { heightCm: 68, lengthM: 3.35 }
      },
      iceTrack: {
        entryPath: 'M 34 114 Q 82 98 128 68',
        entryLabel: 'LBI Edge (3-Turn / Mohawk)',
        toePick: { x: 128, y: 68 },
        airPath: 'M 128 68 Q 192 32 252 68',
        landingPath: 'M 252 68 Q 292 94 334 114',
        landingLabel: 'RBO Landing'
      }
    },
    {
      code: 'Lo',
      name: 'Loop',
      displayName: 'Loop (Lo) (Edge Jump)',
      type: 'edge',
      typeLabel: 'EDGE JUMP',
      rangeLabel: '1Lo – 4Lo',
      takeoff: 'Backward Outside Edge',
      takeoffShort: 'Right Back Outside (RBO)',
      landingShort: 'Right Back Outside (RBO)',
      edgeSensitive: false,
      extraHalfRev: false,
      description:
        'Takes off directly from the backward outside edge with feet crossed. Commonly used as the second or third jump in combinations.',
      tip: 'Deep knee bend with knees pressed together, weight centered squarely over the skating hip without pre-rotating the torso.',
      bv: { 1: 0.5, 2: 1.7, 3: 4.9, 4: 10.5 },
      biomechanics: {
        1: { heightCm: 31, lengthM: 1.55 },
        2: { heightCm: 46, lengthM: 2.20 },
        3: { heightCm: 58, lengthM: 2.75 },
        4: { heightCm: 67, lengthM: 3.15 }
      },
      iceTrack: {
        entryPath: 'M 42 108 C 72 114, 110 92, 128 68',
        entryLabel: 'RBO Crossed Edge',
        toePick: null,
        airPath: 'M 128 68 Q 192 36 250 68',
        landingPath: 'M 250 68 Q 290 94 332 114',
        landingLabel: 'RBO Landing'
      }
    },
    {
      code: 'S',
      name: 'Salchow',
      displayName: 'Salchow (S) (Edge Jump)',
      type: 'edge',
      typeLabel: 'EDGE JUMP',
      rangeLabel: '1S – 4S',
      takeoff: 'Backward Inside Edge',
      takeoffShort: 'Left Back Inside (LBI)',
      landingShort: 'Right Back Outside (RBO)',
      edgeSensitive: false,
      extraHalfRev: false,
      description:
        'An edge jump taking off from a back inside edge. The free leg swings forward in a dynamic scoop, generating rotational torque.',
      tip: "Allow the edge to curve naturally in a 'J' shape and swing the free knee up toward the chin without lunging forward.",
      bv: { 1: 0.4, 2: 1.3, 3: 4.3, 4: 9.7 },
      biomechanics: {
        1: { heightCm: 32, lengthM: 1.65 },
        2: { heightCm: 47, lengthM: 2.30 },
        3: { heightCm: 60, lengthM: 2.90 },
        4: { heightCm: 70, lengthM: 3.40 }
      },
      iceTrack: {
        entryPath: 'M 36 116 C 72 116, 114 98, 128 68',
        entryLabel: 'LBI "J"-Curve Scoop',
        toePick: null,
        airPath: 'M 128 68 Q 192 35 252 68',
        landingPath: 'M 252 68 Q 290 95 332 115',
        landingLabel: 'RBO Landing'
      }
    },
    {
      code: 'T',
      name: 'Toe Loop',
      displayName: 'Toe Loop (T) (Toe Pick Jump)',
      type: 'toe',
      typeLabel: 'TOE PICK JUMP',
      rangeLabel: '1T – 4T',
      takeoff: 'Backward Outside Edge (with toe tap)',
      takeoffShort: 'Right Back Outside (RBO) + L Toe Pick',
      landingShort: 'Right Back Outside (RBO)',
      edgeSensitive: false,
      extraHalfRev: false,
      description:
        "The simplest toe jump, taking off from a backward outside edge with the free foot's toe pick tapping directly behind. The foundation of combinations.",
      tip: 'Reach straight back with the toe pick directly on the line of travel, keeping hips square to the direction of entry.',
      bv: { 1: 0.4, 2: 1.3, 3: 4.2, 4: 9.5 },
      biomechanics: {
        1: { heightCm: 30, lengthM: 1.60 },
        2: { heightCm: 46, lengthM: 2.30 },
        3: { heightCm: 59, lengthM: 2.95 },
        4: { heightCm: 69, lengthM: 3.45 }
      },
      iceTrack: {
        entryPath: 'M 38 96 Q 86 88 128 68',
        entryLabel: 'RBO Edge + L Pick',
        toePick: { x: 128, y: 68 },
        airPath: 'M 128 68 Q 192 36 252 68',
        landingPath: 'M 252 68 Q 292 94 334 114',
        landingLabel: 'RBO Landing'
      }
    }
  ],

  combos: [
    { code: '3Lz+3T', name: 'Triple Lutz + Triple Toe Loop', bv: 10.1, maxJumpBv: 5.9, jumps: ['3Lz', '3T'] },
    { code: '3F+3T', name: 'Triple Flip + Triple Toe Loop', bv: 9.5, maxJumpBv: 5.3, jumps: ['3F', '3T'] },
    { code: '3Lz+1Eu+3S', name: 'Triple Lutz + Euler + Triple Salchow', bv: 10.7, maxJumpBv: 5.9, jumps: ['3Lz', '1Eu', '3S'] },
    { code: '3F+1Eu+3S', name: 'Triple Flip + Euler + Triple Salchow', bv: 10.1, maxJumpBv: 5.3, jumps: ['3F', '1Eu', '3S'] },
    { code: '4T+3T', name: 'Quad Toe Loop + Triple Toe Loop', bv: 13.7, maxJumpBv: 9.5, jumps: ['4T', '3T'] },
    { code: '4Lz+3T', name: 'Quad Lutz + Triple Toe Loop', bv: 15.7, maxJumpBv: 11.5, jumps: ['4Lz', '3T'] },
    { code: '4F+3T', name: 'Quad Flip + Triple Toe Loop', bv: 15.2, maxJumpBv: 11.0, jumps: ['4F', '3T'] },
    { code: '3A+2T', name: 'Triple Axel + Double Toe Loop', bv: 9.3, maxJumpBv: 8.0, jumps: ['3A', '2T'] },
    { code: '2A+3T', name: 'Double Axel + Triple Toe Loop', bv: 7.5, maxJumpBv: 4.2, jumps: ['2A', '3T'] },
    { code: '3Lo+2T', name: 'Triple Loop + Double Toe Loop', bv: 6.2, maxJumpBv: 4.9, jumps: ['3Lo', '2T'] },
    { code: '3Lz+2A+SEQ', name: 'Triple Lutz + Double Axel Sequence', bv: 9.2, maxJumpBv: 5.9, jumps: ['3Lz', '2A'] }
  ],

  spins: [
    {
      code: 'CCoSp',
      name: 'Change Foot Combination Spin',
      displayName: 'Change Foot Combination Spin (CCoSp)',
      type: 'spin',
      typeLabel: 'COMBINATION SPIN',
      rangeLabel: 'B – L4',
      takeoff: 'Camel, Sit & Upright Positions (Both Feet)',
      description:
        'Must include all three basic spin positions (camel, sit, upright) and a clear change of foot, with at least 6 revolutions on each foot.',
      tip: 'Center the spin within the first two revolutions before hitting difficult variations like donut, pancake, or Biellmann.',
      bv: { B: 1.7, 1: 2.0, 2: 2.5, 3: 3.0, 4: 3.5 }
    },
    {
      code: 'FSSp',
      name: 'Flying Sit Spin',
      displayName: 'Flying Sit Spin (FSSp)',
      type: 'spin',
      typeLabel: 'FLYING SPIN',
      rangeLabel: 'B – L4',
      takeoff: 'Airborne Entry into Low Sit Position',
      description:
        'A dynamic jumping entry directly into a low sit position where the thigh of the skating leg is parallel to the ice.',
      tip: 'Achieve clear height and defined air shape during the fly, landing cleanly onto the sweet spot of the blade without traveling.',
      bv: { B: 1.7, 1: 2.0, 2: 2.3, 3: 2.6, 4: 3.0 }
    },
    {
      code: 'FCSp',
      name: 'Flying Camel Spin',
      displayName: 'Flying Camel Spin (FCSp)',
      type: 'spin',
      typeLabel: 'FLYING SPIN',
      rangeLabel: 'B – L4',
      takeoff: 'Butterfly / Flying Entry into Camel',
      description:
        'Enters through the air into an extended camel position with the free leg held backward above hip level and torso parallel to the ice.',
      tip: 'Keep the back arched and free leg lifted high through the landing so the spin immediately locks into a strong horizontal line.',
      bv: { B: 1.9, 1: 2.3, 2: 2.6, 3: 2.8, 4: 3.2 }
    },
    {
      code: 'LSp',
      name: 'Layback Spin',
      displayName: 'Layback Spin (LSp)',
      type: 'spin',
      typeLabel: 'UPRIGHT SPIN',
      rangeLabel: 'B – L4',
      takeoff: 'Upright Spin with Arched Back / Sideways Lean',
      description:
        'An iconic artistic upright spin where the head and shoulders drop backward (or sideways) toward the ice, often transitioning into a Biellmann.',
      tip: 'Press the hips gently forward as the upper back arches to stay balanced directly over the rocker of the blade.',
      bv: { B: 1.2, 1: 1.5, 2: 1.9, 3: 2.4, 4: 2.7 }
    },
    {
      code: 'SSp',
      name: 'Sit Spin',
      displayName: 'Sit Spin (SSp)',
      type: 'spin',
      typeLabel: 'BASIC SPIN',
      rangeLabel: 'B – L4',
      takeoff: 'Low Sit Position (Thigh Parallel to Ice)',
      description:
        'Fundamental low spin on one foot. Higher levels reward difficult variations (broken leg, cannonball, pancake) and edge changes.',
      tip: 'Drop straight down over your heel once centered; keep shoulders relaxed and slightly forward over the skating knee.',
      bv: { B: 1.1, 1: 1.3, 2: 1.6, 3: 2.1, 4: 2.5 }
    },
    {
      code: 'CSp',
      name: 'Camel Spin',
      displayName: 'Camel Spin (CSp)',
      type: 'spin',
      typeLabel: 'BASIC SPIN',
      rangeLabel: 'B – L4',
      takeoff: 'Extended Horizontal Camel Position',
      description:
        'Skater rotates in a spiral-like horizontal line with the free leg extended straight behind and knee above hip height.',
      tip: 'Hold a steady deep entrance edge before snapping up into the horizontal line so the free hip stays open and lifted.',
      bv: { B: 1.1, 1: 1.4, 2: 1.8, 3: 2.3, 4: 2.6 }
    }
  ],

  steps: [
    {
      code: 'StSq',
      name: 'Step Sequence',
      displayName: 'Step Sequence (StSq)',
      type: 'step',
      typeLabel: 'STEP SEQUENCE',
      rangeLabel: 'B – L4',
      takeoff: 'Full-Ice Pattern of Difficult Turns & Steps',
      description:
        'A full-ice showcase of skating skills combining rockers, counters, brackets, twizzles, loops, and choctaws in both directions with upper-body movement.',
      tip: 'Achieve Level 4 by executing clean difficult turns on both feet with deep edges, clear rhythmic phrasing, and full body engagement.',
      bv: { B: 1.5, 1: 1.8, 2: 2.6, 3: 3.3, 4: 3.9 },
      fixedGoeStep: null
    },
    {
      code: 'ChSq',
      name: 'Choreographic Sequence',
      displayName: 'Choreographic Sequence (ChSq1)',
      type: 'step',
      typeLabel: 'CHOREOGRAPHIC',
      rangeLabel: 'Level 1 Fixed',
      takeoff: 'Free Skate Signature Artistic Highlight',
      description:
        'Required in Free Skate programs. Consists of at least two skating movements such as spirals, Ina Bauers, spread eagles, hydroblading, or cantilever.',
      tip: 'ChSq1 has a fixed 3.00 Base Value, but every +1 GOE adds a huge +0.50 pts (up to +2.50 pts) for speed, musicality, and extension.',
      bv: { 1: 3.0 },
      fixedGoeStep: 0.5
    }
  ],

  jumpPresets: [
    { label: '4F', jump: 'F', rot: 4 },
    { label: '3A', jump: 'A', rot: 3 },
    { label: '4Lz', jump: 'Lz', rot: 4 },
    { label: '4T', jump: 'T', rot: 4 },
    { label: '3Lz', jump: 'Lz', rot: 3 },
    { label: '3Lo', jump: 'Lo', rot: 3 },
    { label: '2A', jump: 'A', rot: 2 }
  ],

  // Forward-takeoff first pose (1/8) used exclusively for Axel jumps
  axelFirstPose: {
    index: 0,
    fraction: '1/8',
    label: 'Forward Axel Takeoff',
    src: 'assets/pose-1-axel.png',
    naturalW: 159,
    naturalH: 223,
    displayH: 142,
    anchorX: 0.03,
    anchorY: 0.991
  },

  // 8 sequential jump poses (1/8 through 8/8 of flight), with exact pixel-measured
  // skate blade edge anchor ratios (anchorX, anchorY) so the blade touches the parabola directly.
  jumpPoses: [
    {
      index: 0,
      fraction: '1/8',
      label: 'Takeoff Setup',
      src: 'assets/pose-1.png',
      naturalW: 785,
      naturalH: 738,
      displayH: 152,
      anchorX: 0.356,
      anchorY: 0.996
    },
    {
      index: 1,
      fraction: '2/8',
      label: 'Takeoff Push',
      src: 'assets/pose-2.png',
      naturalW: 272,
      naturalH: 469,
      displayH: 138,
      anchorX: 0.817,
      anchorY: 0.996
    },
    {
      index: 2,
      fraction: '3/8',
      label: 'Lift & Rise',
      src: 'assets/pose-3.png',
      naturalW: 143,
      naturalH: 497,
      displayH: 148,
      anchorX: 0.508,
      anchorY: 0.996
    },
    {
      index: 3,
      fraction: '4/8',
      label: 'Ascent Rotation',
      src: 'assets/pose-4.png',
      naturalW: 151,
      naturalH: 472,
      displayH: 146,
      anchorX: 0.700,
      anchorY: 0.996
    },
    {
      index: 4,
      fraction: '5/8',
      label: 'Apex Air Position',
      src: 'assets/pose-5.png',
      naturalW: 172,
      naturalH: 490,
      displayH: 148,
      anchorX: 0.545,
      anchorY: 0.996
    },
    {
      index: 5,
      fraction: '6/8',
      label: 'Descent & Unwind',
      src: 'assets/pose-6.png',
      naturalW: 209,
      naturalH: 429,
      displayH: 136,
      anchorX: 0.448,
      anchorY: 0.996
    },
    {
      index: 6,
      fraction: '7/8',
      label: 'Landing Check',
      src: 'assets/pose-7.png',
      naturalW: 398,
      naturalH: 395,
      displayH: 130,
      anchorX: 0.225,
      anchorY: 0.995
    },
    {
      index: 7,
      fraction: '8/8',
      label: 'Exit Glide',
      src: 'assets/pose-8.png',
      naturalW: 523,
      naturalH: 547,
      displayH: 150,
      anchorX: 0.793,
      anchorY: 0.996
    }
  ],

  programPresets: {
    'women-sp': [
      { name: 'Double Axel', code: '2A', bv: 3.3, bonus: 0, goe: 2, goeAdj: 0.66, ded: 0, total: 3.96 },
      { name: 'Triple Lutz + Triple Toe', code: '3Lz+3T', bv: 10.1, bonus: 0, goe: 2, goeAdj: 1.18, ded: 0, total: 11.28 },
      { name: 'Flying Camel Spin L4', code: 'FCSp4', bv: 3.2, bonus: 0, goe: 3, goeAdj: 0.96, ded: 0, total: 4.16 },
      { name: 'Triple Flip (2nd Half)', code: '3Fx', bv: 5.3, bonus: 0.53, goe: 3, goeAdj: 1.59, ded: 0, total: 7.42 },
      { name: 'Layback Spin L4', code: 'LSp4', bv: 2.7, bonus: 0, goe: 3, goeAdj: 0.81, ded: 0, total: 3.51 },
      { name: 'Step Sequence L4', code: 'StSq4', bv: 3.9, bonus: 0, goe: 3, goeAdj: 1.17, ded: 0, total: 5.07 },
      { name: 'Change Foot Combo Spin L4', code: 'CCoSp4', bv: 3.5, bonus: 0, goe: 3, goeAdj: 1.05, ded: 0, total: 4.55 }
    ],
    'men-fs': [
      { name: 'Quad Lutz', code: '4Lz', bv: 11.5, bonus: 0, goe: 3, goeAdj: 3.45, ded: 0, total: 14.95 },
      { name: 'Quad Flip', code: '4F', bv: 11.0, bonus: 0, goe: 3, goeAdj: 3.3, ded: 0, total: 14.3 },
      { name: 'Quad Toe + Triple Toe', code: '4T+3T', bv: 13.7, bonus: 0, goe: 2, goeAdj: 1.9, ded: 0, total: 15.6 },
      { name: 'Triple Axel', code: '3A', bv: 8.0, bonus: 0, goe: 3, goeAdj: 2.4, ded: 0, total: 10.4 },
      { name: 'Flying Sit Spin L4', code: 'FSSp4', bv: 3.0, bonus: 0, goe: 2, goeAdj: 0.6, ded: 0, total: 3.6 },
      { name: 'Step Sequence L4', code: 'StSq4', bv: 3.9, bonus: 0, goe: 4, goeAdj: 1.56, ded: 0, total: 5.46 },
      { name: 'Quad Salchow (2nd Half)', code: '4Sx', bv: 9.7, bonus: 0.97, goe: 2, goeAdj: 1.94, ded: 0, total: 12.61 },
      { name: 'Triple Lutz + 1Eu + 3S (2nd Half)', code: '3Lz+1Eu+3Sx', bv: 10.7, bonus: 1.07, goe: 2, goeAdj: 1.18, ded: 0, total: 12.95 },
      { name: 'Choreographic Sequence', code: 'ChSq1', bv: 3.0, bonus: 0, goe: 4, goeAdj: 2.0, ded: 0, total: 5.0 },
      { name: 'Change Foot Combo Spin L4', code: 'CCoSp4', bv: 3.5, bonus: 0, goe: 3, goeAdj: 1.05, ded: 0, total: 4.55 }
    ]
  }
};

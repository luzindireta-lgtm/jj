export type DeviceMode = "disco" | "cassete";
export type MechanicalPhase = "presenting" | "positioning" | "lowering" | "ready";

// Opening animations complete before any platter/reel animation is allowed.
export const motionSequence = {
  disco: { positioning: 350, lowering: 1550, ready: 2350 },
  cassete: { positioning: 350, lowering: 1100, ready: 1600 },
} satisfies Record<DeviceMode, Record<"positioning" | "lowering" | "ready", number>>;

export function deviceIsSpinning(playing: boolean, phase: MechanicalPhase) {
  return playing && phase === "ready";
}
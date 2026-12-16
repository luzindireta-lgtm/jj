import { useEffect, useState } from "react";
import { deviceIsSpinning, motionSequence, type DeviceMode, type MechanicalPhase } from "@/lib/device-motion";

// Shared opening/resume sequence for both equipment presentations.
export function useDeviceMotion(mode: DeviceMode, playing: boolean) {
  const [phase, setPhase] = useState<MechanicalPhase>("presenting");
  const [rotationArmed, setRotationArmed] = useState(false);
  useEffect(() => {
    setRotationArmed(false);
    if (!playing) return;
    const timer = setTimeout(() => setRotationArmed(true), 800);
    return () => clearTimeout(timer);
  }, [playing]);
  useEffect(() => {
    setPhase("presenting");
    const sequence = motionSequence[mode];
    const timers = [setTimeout(() => setPhase("positioning"), sequence.positioning), setTimeout(() => setPhase("lowering"), sequence.lowering), setTimeout(() => setPhase("ready"), sequence.ready)];
    return () => timers.forEach(clearTimeout);
  }, [mode]);
  return { phase, spinning: rotationArmed && deviceIsSpinning(playing, phase), needleDown: playing && (phase === "lowering" || phase === "ready") };
}
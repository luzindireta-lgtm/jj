import { describe, expect, it } from "vitest";
import { deviceIsSpinning, motionSequence } from "@/lib/device-motion";

describe("Mecânica sincronizada com a transmissão", () => {
  it("só permite girar depois de posicionar e abaixar a agulha", () => {
    expect(motionSequence.disco.positioning).toBeLessThan(motionSequence.disco.lowering);
    expect(motionSequence.disco.lowering).toBeLessThan(motionSequence.disco.ready);
    expect(deviceIsSpinning(true, "positioning")).toBe(false);
    expect(deviceIsSpinning(true, "lowering")).toBe(false);
    expect(deviceIsSpinning(true, "ready")).toBe(true);
  });
  it("fecha o compartimento antes de permitir rotação dos carretéis", () => {
    expect(motionSequence.cassete.positioning).toBeLessThan(motionSequence.cassete.ready);
    expect(deviceIsSpinning(true, "presenting")).toBe(false);
    expect(deviceIsSpinning(true, "ready")).toBe(true);
  });
  it("interrompe a rotação ao pausar a transmissão", () => {
    expect(deviceIsSpinning(false, "ready")).toBe(false);
  });
});
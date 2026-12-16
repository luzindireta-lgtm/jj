import { describe, expect, it } from "vitest";
import { lastFiveTracks, volumeAngle, volumeFromDrag } from "@/lib/disco-controls";

describe("Controles da sala de audição", () => {
  it("limita o histórico às cinco faixas reais mais recentes, sem preencher faltantes", () => {
    expect(lastFiveTracks([1, 2, 3, 4, 5, 6, 7])).toEqual([1, 2, 3, 4, 5]);
    expect(lastFiveTracks([1, 2])).toEqual([1, 2]);
    expect(lastFiveTracks([])).toEqual([]);
  });
  it("aumenta o volume ao girar para cima e limita o áudio a 0–100%", () => {
    expect(volumeFromDrag(0.5, 40)).toBe(0.75);
    expect(volumeFromDrag(0.5, -40)).toBe(0.25);
    expect(volumeFromDrag(0.75, 160)).toBe(1);
    expect(volumeFromDrag(0.25, -160)).toBe(0);
  });
  it("corresponde os extremos do potenciômetro ao volume real", () => {
    expect(volumeAngle(0)).toBe(-135);
    expect(volumeAngle(0.5)).toBe(0);
    expect(volumeAngle(1)).toBe(135);
  });
});
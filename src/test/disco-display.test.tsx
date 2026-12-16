import { beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render } from "@testing-library/react";
import { DiscoDisplay } from "@/components/disco/disco-controls";

const shared = vi.hoisted(() => ({ state: "playing", nowPlaying: { data: { title: "Rio", artist: "Duran Duran" } } }));
vi.mock("@/components/radio-context", () => ({ useRadioPlayer: () => shared }));

describe("Visores fotográficos sincronizados", () => {
  beforeEach(() => { cleanup(); shared.nowPlaying.data = { title: "Rio", artist: "Duran Duran" }; });
  it("lê a mesma faixa e atualiza os dois equipamentos quando o sinal muda", () => {
    const view = render(<><DiscoDisplay /><DiscoDisplay walkman /></>);
    expect(view.getAllByText(shared.nowPlaying.data.title)).toHaveLength(2);
    expect(view.getAllByText(shared.nowPlaying.data.artist)).toHaveLength(2);
    shared.nowPlaying.data = { title: "Lover, You Should've Come Over", artist: "Jeff Buckley" };
    view.rerender(<><DiscoDisplay /><DiscoDisplay walkman /></>);
    expect(view.getAllByText(shared.nowPlaying.data.title)).toHaveLength(2);
    expect(view.getAllByText(shared.nowPlaying.data.artist)).toHaveLength(2);
    expect(view.queryByText("Rio")).toBeNull();
  });
});
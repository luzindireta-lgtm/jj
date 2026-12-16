import vinyl from "@/assets/vinyl-round.webp.asset.json";
import space from "@/assets/space.webp.asset.json";
import { RadioLogo } from "./radio-logo";
import { useRadioPlayer } from "./radio-context";

export function RadioVinyl() {
  const { state } = useRadioPlayer();
  return <div className={`vinyl-assembly ${state === "playing" ? "is-playing" : ""}`}>
    <div className="vinyl-disc" aria-label="Disco de vinil da Rádio Satélite Perdido">
      <img src={vinyl.url} alt="" className="vinyl-texture" />
      <div className="vinyl-label"><img src={space.url} alt="" className="label-space" /><RadioLogo className="label-logo" /><span className="spindle" /></div>
    </div>
  </div>;
}

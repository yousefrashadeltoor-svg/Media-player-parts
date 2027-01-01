import { useState } from "react";
import { a, B, Canvas, Im, Slider, T } from "../kit";

export default function ExportDialog() {
  const [f, setF] = useState(0);
  const [q, setQ] = useState(0.285);
  const [r, setR] = useState(1);
  const size = (3.2 * [1, 2.3, 0.75][f] * (0.14 + q * 0.7) * [0.35, 1, 1.2][r]).toFixed(1);
  const group = { background: "#f0f0f0", boxShadow: "inset 0 0 0 1px #fff, 0 2px 8px #0000000a" };
  const sel = { boxShadow: "0 4px 14px #00000010, inset 0 0 0 1px #fff" };
  const radio = (x: number, y: number, on: boolean) => <B x={x - 6.5} y={y - 6.5} w={13} h={13} r={7} bg={on ? "#fff" : "#e2e2e2"} style={{ boxShadow: on ? "inset 0 0 0 4.5px #222" : "none" }} />;
  return (
    <Canvas w={640} h={480} bg="#8d8f91" style={{ borderRadius: 14, color: "#161616" }}>
      <Im src={a("t21/eye")} x={21} y={97} w={320} h={392} r={18} style={{ opacity: 0.55 }} pos="left" />
      <B x={120} y={44} w={400} h={470} r={18} bg="#efefef" style={{ boxShadow: "0 20px 50px #0003" }} />
      <T x={134} y={71} s={15.5} wt={600}>Export image</T>
      <Im src={a("t21/eye")} x={134} y={96} w={24} h={30} r={5} />
      <T x={168} y={103} s={10.5} wt={600}>makeup-look.jpg</T>
      <T x={168} y={119} s={10} c="#777">Original: 587 x 719 px&nbsp;&nbsp; 3.2 MB</T>
      <B x={420} y={99} w={87} h={24} r={8} bg="#f6f6f6" style={{ boxShadow: "0 2px 8px #0000000f" }} />
      <T x={463} y={111} s={9.5} al="c" c="#777">3.2 MB → <b style={{ color: "#111" }}>{size} MB</b></T>

      <B x={134} y={142} w={373} h={105} r={14} style={group} />
      <T x={147} y={161} s={10.5} wt={600}>Format</T>
      <B x={147 + f * 117.5} y={175} w={112} h={61} r={10} bg="#f2f2f2" style={{ ...sel, transition: "left .25s" }} />
      {[["JPG", "Best for photos"], ["PNG", "Lossless, transparency"], ["WebP", "Smallest size"]].map(([n, d], i) => (
        <div key={n}>
          <T x={158 + i * 117.3} y={196} s={10.5} wt={600}>{n}</T>
          <T x={158 + i * 117.3} y={215} s={9} c="#777">{d}</T>
          {radio(241.5 + i * 117.3, 196, f === i)}
          <B x={147 + i * 117.5} y={175} w={112} h={61} onClick={() => setF(i)} />
        </div>
      ))}

      <B x={134} y={260} w={373} h={72} r={14} style={group} />
      <T x={147} y={279} s={10.5} wt={600}>Quality</T>
      <Slider x={147} y={300} w={346} v={q} onChange={setQ} th={3} track="#e0e0e0" fill="#e0e0e0" knob={13} knobStyle={{ background: "#fafafa", boxShadow: "0 2px 7px #0003" }} />
      <T x={147} y={313} s={9} c="#777">Smaller file</T>
      <T x={493} y={313} s={9} c="#777" al="r">Best quality</T>

      <B x={134} y={345} w={373} h={104} r={14} style={group} />
      <T x={147} y={364} s={10.5} wt={600}>Resolution</T>
      <B x={147 + r * 117.3} y={378} w={112} h={61} r={10} bg="#f2f2f2" style={{ ...sel, transition: "left .25s" }} />
      {[["50%", "293 x 359"], ["100%", "587 x 719"], ["Custom", "px"]].map(([n, d], i) => (
        <div key={n}>
          <T x={158 + i * 117.3} y={399} s={10.5} wt={600}>{n}</T>
          <T x={158 + i * 117.3} y={419} s={9.5} c="#777">{d}</T>
          {radio(241.5 + i * 117.3, 399, r === i)}
          <B x={147 + i * 117.5} y={378} w={112} h={61} onClick={() => setR(i)} />
        </div>
      ))}
      <B x={134} y={463} w={373} h={60} r={14} style={group} />
      <T x={147} y={481} s={10.5} wt={600} c="#bbb">Options</T>
    </Canvas>
  );
}

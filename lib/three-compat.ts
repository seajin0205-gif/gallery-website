import { setConsoleFunction } from "three";

let installed = false;

/** R3F still constructs THREE.Clock; Three r183+ warns on every Canvas. */
export function silenceR3FClockDeprecation() {
  if (installed) return;
  installed = true;

  setConsoleFunction((type, message, ...params) => {
    if (type === "warn" && message.includes("Clock:")) return;
    const log = console[type] ?? console.warn;
    log(message, ...params);
  });
}

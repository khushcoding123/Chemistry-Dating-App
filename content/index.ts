import ch0 from "./ch0";
import ch1 from "./ch1";
import ch2 from "./ch2";
import ch3 from "./ch3";
import ch4 from "./ch4";
import ch5 from "./ch5";
export const lessons = [ch0, ch1, ch2, ch3, ch4, ch5];
export const rubricId = (anchor: string) => anchor.split("-")[0].toUpperCase();
const sub: Record<string, string> = { nacl: "NaCl", mgcl2: "MgCl₂", h2o: "H₂O", co2: "CO₂" };
/** Rubric id plus the compound for lessons that share one criterion (e.g. "I2 NaCl"). */
export const lessonLabel = (anchor: string) => {
  const [, key] = anchor.split("-");
  return rubricId(anchor) + (key ? " " + (sub[key] ?? key) : "");
};

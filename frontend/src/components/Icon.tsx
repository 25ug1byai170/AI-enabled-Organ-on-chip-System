/* Material Symbols (Apache-2.0) bundled from @material-symbols/svg-400, so the
   dashboard works offline on lab laptops. Only the icons used here are bundled. */
import add from "@material-symbols/svg-400/outlined/add.svg?raw";
import air from "@material-symbols/svg-400/outlined/air.svg?raw";
import analytics from "@material-symbols/svg-400/outlined/analytics.svg?raw";
import biotech from "@material-symbols/svg-400/outlined/biotech.svg?raw";
import dashboard from "@material-symbols/svg-400/outlined/dashboard.svg?raw";
import emergencyHome from "@material-symbols/svg-400/outlined/emergency_home.svg?raw";
import labs from "@material-symbols/svg-400/outlined/labs.svg?raw";
import memory from "@material-symbols/svg-400/outlined/memory.svg?raw";
import modelTraining from "@material-symbols/svg-400/outlined/model_training.svg?raw";
import monitorHeart from "@material-symbols/svg-400/outlined/monitor_heart.svg?raw";
import psychology from "@material-symbols/svg-400/outlined/psychology.svg?raw";
import receiptLong from "@material-symbols/svg-400/outlined/receipt_long.svg?raw";
import remove from "@material-symbols/svg-400/outlined/remove.svg?raw";
import science from "@material-symbols/svg-400/outlined/science.svg?raw";
import sensors from "@material-symbols/svg-400/outlined/sensors.svg?raw";
import settings from "@material-symbols/svg-400/outlined/settings.svg?raw";
import showChart from "@material-symbols/svg-400/outlined/show_chart.svg?raw";
import speed from "@material-symbols/svg-400/outlined/speed.svg?raw";
import thermostat from "@material-symbols/svg-400/outlined/thermostat.svg?raw";
import tune from "@material-symbols/svg-400/outlined/tune.svg?raw";
import waterDrop from "@material-symbols/svg-400/outlined/water_drop.svg?raw";

const ICONS = {
  add, air, analytics, biotech, dashboard, emergency_home: emergencyHome, labs, memory,
  model_training: modelTraining, monitor_heart: monitorHeart, psychology, receipt_long: receiptLong, remove,
  science, sensors, settings, show_chart: showChart, speed, thermostat, tune, water_drop: waterDrop,
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, className = "", label }: { name: IconName; className?: string; label?: string }) {
  return (
    <span className={`icon ${className}`} role={label ? "img" : undefined} aria-label={label}
      aria-hidden={label ? undefined : true} dangerouslySetInnerHTML={{ __html: ICONS[name] }} />
  );
}

/** Pick an icon from the measurement key/name. Unknown measurements get a generic sensor icon. */
export function measurementIcon(key: string, name = ""): IconName {
  const s = `${key} ${name}`.toLowerCase();
  if (/oxygen|\bo2\b|\bdo\b|dissolved/.test(s)) return "air";
  if (/flow/.test(s)) return "water_drop";
  if (/glucose|nutrient|lactate|metabolite/.test(s)) return "science";
  if (/temp/.test(s)) return "thermostat";
  if (/(^|_|\s)ph($|_|\s)/.test(s)) return "labs";
  if (/pressure/.test(s)) return "speed";
  return "sensors";
}

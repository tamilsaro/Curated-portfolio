import {
  FiAperture,
  FiBox,
  FiCommand,
  FiLayers,
  FiPenTool,
  FiSmartphone,
} from "react-icons/fi";

const disciplines = [
  ["Product design", FiBox],
  ["User research", FiCommand],
  ["Prototyping", FiLayers],
  ["Visual identity", FiPenTool],
  ["Mobile UX", FiSmartphone],
  ["Interaction design", FiAperture],
];

export function Ribbon() {
  return (
    <div className="ribbon" aria-hidden="true">
      <div className="belt">
        {[0, 1].map((copy) => (
          <div className="run" key={copy}>
            {disciplines.map(([label, Icon]) => (
              <span key={label}>
                <Icon />
                {label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function InventoryGraph({ items, quantities }) {
  const total = quantities.reduce((sum, x) => sum + x, 0);
  return (
    <div className="stockGraph">
      <div>
        <small>Sample inventory</small>
        <strong key={total}>{total} units</strong>
      </div>
      <div
        className="columns"
        role="img"
        aria-label={items
          .map((item, i) => item + ": " + quantities[i])
          .join(", ")}
      >
        {items.map((item, i) => (
          <div key={item} className="track">
            <div
              className="level"
              style={{
                height:
                  Math.max(2, (quantities[i] * 100) / Math.max(...quantities)) +
                  "%",
                animationDelay: i * 0.09 + "s",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Orbit({ tools, selected }) {
  return (
    <div aria-hidden="true" className="satellites">
      {tools
        .filter((_, i) => i !== selected)
        .map(([img, name], i) => (
          <div
            className="satellite"
            key={name}
            style={{ "--angle": i * 72 + "deg" }}
          >
            <img alt="" src={img} />
          </div>
        ))}
    </div>
  );
}

export function Quote({ children }) {
  return (
    <blockquote>
      {children
        .trim()
        .split(/\s+/)
        .map((word, i) => (
          <span key={i}>{word} </span>
        ))}
    </blockquote>
  );
}

export function tilt(event) {
  const el = event.currentTarget;
  if (event.pointerType !== "mouse" || !el.closest(".moving .grid")) return;
  const rect = el.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  el.style.setProperty("--yaw", x * 9 + "deg");
  el.style.setProperty("--pitch", y * -8 + "deg");
  el.style.setProperty("--light", (x + 0.5) * 100 + "%");
}
export function untilt(event) {
  const el = event.currentTarget;
  for (const name of ["--yaw", "--pitch", "--light"])
    el.style.removeProperty(name);
}

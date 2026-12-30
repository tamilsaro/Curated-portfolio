import { Title } from "./Studio";
import { InventoryGraph } from "./Kinetic";
import { useState } from "react";
import {
  FiArrowUpRight,
  FiBox,
  FiRefreshCw,
  FiCornerUpLeft,
  FiChevronRight,
} from "react-icons/fi";
import { projects } from "./projects";

const steps = [
  [
    "Find the problem",
    "A busy inventory list hides urgent work. Which products need attention today?",
  ],
  [
    "Focus the view",
    "Separate low and empty stock so a team can act on the most urgent items first.",
  ],
  [
    "Test the interaction",
    "Add 24 units to an item and check the new quantity. The action can be undone.",
  ],
  [
    "Check the outcome",
    "Review the remaining alerts, then undo a change or reset the sample data.",
  ],
];
const products = [
  "Wireless keyboard",
  "Studio headphones",
  "USB-C hub",
  "Laptop stand",
  "Wireless mouse",
];
const initial = [128, 9, 0, 64, 12];
const filters = ["All items", "Low stock", "Out of stock"];
const status = (n) => (n === 0 ? 2 : n < 20 ? 1 : 0);

export default function Process() {
  const [step, show] = useState(0);
  const [filter, select] = useState(0);
  const [history, update] = useState([initial]);
  const [message, tell] = useState("");
  const qty = history.at(-1);
  const visible = products
    .map((_, i) => i)
    .filter((i) => !filter || status(qty[i]) === filter);
  function choose(i) {
    show(i);
    select(i === 1 ? 1 : 0);
    tell("");
  }
  function restock(i) {
    const next = [...qty];
    next[i] += 24;
    update([...history, next]);
    tell(products[i] + " now has " + next[i] + " units.");
    show(3);
  }
  return (
    <section id="process" className="dark section">
      <div className="wrap split">
        <div>
          <small>02 / Design process</small>
          <Title>Inside Stockwise.</Title>
          <p>Try the inventory flow using sample data.</p>
          <InventoryGraph items={products} quantities={qty} />
          <div className="steps" role="group" aria-label="Design stages">
            {steps.map(([name, detail], i) => (
              <button
                key={name}
                aria-pressed={step === i}
                onClick={() => choose(i)}
              >
                <span>0{i + 1}</span>
                {name}
                <FiChevronRight />
              </button>
            ))}
          </div>
          <a className="text" href={projects[0].href}>
            Read the case study <FiArrowUpRight />
          </a>
        </div>
        <div className="demo">
          <div className="demoTop">
            <strong>
              <FiBox /> Stockwise
            </strong>
            <button
              onClick={() => {
                update([initial]);
                choose(0);
                tell("Sample inventory reset.");
              }}
            >
              <FiRefreshCw /> Reset
            </button>
          </div>
          <div className="brief">
            <div className="swap" key={step}>
              <small>
                0{step + 1} / {steps[step][0]}
              </small>
              <p>{steps[step][1]}</p>
            </div>
          </div>
          <div className="filters" role="group" aria-label="Inventory filters">
            {filters.map((label, i) => (
              <button
                key={label}
                aria-pressed={filter === i}
                onClick={() => {
                  select(i);
                  tell("");
                }}
              >
                {label} (
                {i ? qty.filter((n) => status(n) === i).length : qty.length})
              </button>
            ))}
          </div>
          <div className="inventory" key={filter}>
            {visible.map((i) => (
              <div className="item" key={i}>
                <div>
                  {products[i]}
                  <span className={"stock s" + status(qty[i])}>
                    {filters[status(qty[i])] === filters[0]
                      ? "In stock"
                      : filters[status(qty[i])]}
                  </span>
                </div>
                <b key={qty[i]}>{qty[i]}</b>
                <button
                  onClick={() => restock(i)}
                  aria-label={"Add 24 units to " + products[i]}
                >
                  +24
                </button>
              </div>
            ))}
            {!visible.length && (
              <p className="empty">
                All caught up.{" "}
                <button onClick={() => select(0)}>Show all items</button>
              </p>
            )}
          </div>
          <div className="undo">
            <span role="status">
              {message || "Choose +24 to restock an item."}
            </span>
            <button
              disabled={history.length === 1}
              onClick={() => {
                update(history.slice(0, -1));
                tell("Last restock undone.");
              }}
            >
              <FiCornerUpLeft /> Undo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

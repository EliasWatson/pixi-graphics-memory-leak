import "./style.css";
import { Application, Graphics } from "pixi.js";

function updateTimeCounter() {
  const element = document.querySelector("#time-counter");
  if (!element) return;

  const timeString = (performance.now() / 1000).toLocaleString(undefined, {
    maximumFractionDigits: 0,
  });
  element.textContent = `${timeString} Seconds`;
}

function updateUpdateCounter(updates: number) {
  const element = document.querySelector("#update-counter");
  if (!element) return;

  const updatesString = updates.toLocaleString();
  element.textContent = `${updatesString} Updates`;
}

(async () => {
  setInterval(updateTimeCounter, 1000);

  const app = new Application();
  await app.init({ resizeTo: window });
  document.body.appendChild(app.canvas);

  const g = new Graphics();
  app.stage.addChild(g);

  let updates = 0;
  app.ticker.add(() => {
    const time = performance.now() / 10;
    const height = app.renderer.height;
    const scale = 25;

    g.clear();

    for (let i = 0; i < 40000; i++) {
      const x = i * scale - time;
      g.moveTo(x, 0);
      g.lineTo(x, height);
      g.stroke({ color: "#ff0000" });
    }

    updates++;
    if (updates % 10 === 0) {
      updateUpdateCounter(updates);
    }
  });
})();

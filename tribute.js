const hero = document.querySelector("[data-tribute-swipe]");
const trigger = hero.querySelector(".tribute-toggle");
const drawer = document.querySelector("#tribute");

function openTribute() {
  if (!drawer.open) drawer.showModal();
}

trigger.hidden = false;
trigger.addEventListener("click", openTribute);
drawer.addEventListener("close", () => trigger.focus({ preventScroll: true }));

let start;

hero.classList.add("can-swipe");

hero.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "touch" && event.isPrimary) {
    start = { x: event.clientX, y: event.clientY, id: event.pointerId };
  }
});

hero.addEventListener("pointercancel", (event) => {
  if (start?.id === event.pointerId) start = undefined;
});

hero.addEventListener("pointerup", (event) => {
  if (start?.id !== event.pointerId) return;

  const x = event.clientX - start.x;
  const y = event.clientY - start.y;
  start = undefined;

  if (x >= 70 && x > Math.abs(y) * 1.6) {
    openTribute();
  }
});

let horizontalDistance = 0;
let lastWheelTime = 0;

hero.addEventListener("wheel", (event) => {
  if (event.ctrlKey || event.deltaX >= 0 || -event.deltaX <= Math.abs(event.deltaY) * 1.6) {
    horizontalDistance = 0;
    return;
  }

  if (event.timeStamp - lastWheelTime > 180) horizontalDistance = 0;
  lastWheelTime = event.timeStamp;
  horizontalDistance -= event.deltaX * (event.deltaMode === 1 ? 16 : 1);

  if (horizontalDistance >= 80) {
    horizontalDistance = 0;
    openTribute();
  }
}, { passive: true });
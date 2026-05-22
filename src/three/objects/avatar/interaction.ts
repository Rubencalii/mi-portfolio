import { Box3 } from "three";
import { avatar } from "./index";
import { animations } from "./animations";
import { raycast } from "../../utils/raycast";
import { sceneWeights } from "../../../animations/scenes";
import gsap from "gsap";

import type { ClickableBox3 } from "../../types";

let box3: ClickableBox3 | null = null;
let isBusy = false;

// Mouse NDC x: -1 (left) to 1 (right)
const mouse = { x: 0 };
const current = { y: 0 }; // current applied y-offset

const handleMouseMove = (e: MouseEvent) => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
};

const handleClick = () => {
  if (isBusy) return;
  // No hacer nada si el avatar está durmiendo en contact
  if (sceneWeights.contact > 0.5) return;

  isBusy = true;
  animations.triggerWave();
  gsap.delayedCall(3.8, () => {
    isBusy = false;
  });
};

const init = () => {
  window.addEventListener("mousemove", handleMouseMove);

  box3 = Object.assign(new Box3(), {
    onClick: handleClick,
    hoverSound: "hover",
  }) as ClickableBox3;

  raycast.boxesToCheck.push(box3);

  gsap.ticker.add(tick);
};

const tick = () => {
  // Update bounding box every frame to follow the avatar
  if (box3 && avatar.getMesh()) {
    box3.setFromObject(avatar.transform);
    box3.expandByScalar(0.4);
  }

  // Don't touch rotation in contact section
  if (sceneWeights.contact > 0.001) {
    current.y += (0 - current.y) * 0.06;
    return;
  }

  // Mouse follow en todas las secciones excepto contact
  const target = mouse.x * 0.16; // max ±9° en radianes
  current.y += (target - current.y) * 0.03;
  // Durante la sección about el avatar ya está animando, reducir el efecto
  const blend = 1 - Math.max(0, Math.min(1, sceneWeights.about));
  avatar.transform.rotation.y = avatar.waypointsRotation.y + current.y * blend;
};

const destroy = () => {
  window.removeEventListener("mousemove", handleMouseMove);
  gsap.ticker.remove(tick);
  if (box3) {
    const idx = raycast.boxesToCheck.indexOf(box3);
    if (idx !== -1) raycast.boxesToCheck.splice(idx, 1);
  }
  box3 = null;
};

export const avatarInteraction = { init, destroy };

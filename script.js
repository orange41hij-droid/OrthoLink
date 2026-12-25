
const elasticSetups = {
  class2: {
    title: "Class 2 Elastics",
    instructions: "Wear 22 hours a day. Remove only to eat and brush.",
    hookGuide: "Upper canine to lower first molar",
    image: "images/class2.png"
  },
  // Next one goes right here inside the same object
    class3: {
    title: "Class 3 Elastics",
    instructions: "Wear 22 hours a day. Remove only to eat and brush.",
    hookGuide: "Lower canine to upper first molar",
    image: "images/class3.png"
  },
  box: {
    title: "Box Elastics",
    instructions: "Wear 22 hours a day. Remove only to eat and brush.",
    hookGuide: "Square shape connecting upper and lower side teeth",
    image: "images/box.png"
  },
  triangle: {
    title: "Triangle Elastics",
    instructions: "Wear 22 hours a day. Remove only to eat and brush.",
    hookGuide: "Upper canine to lower canine and lower premolar",
    image: "images/triangle.png"
  },
  crossbite: {
    title: "Crossbite Elastics",
    instructions: "Wear 22 hours a day. Remove only to eat and brush.",
    hookGuide: "Inside of upper tooth across to outside of lower tooth",
    image: "images/crossbite.png"
  },
  front: {
    title: "Anterior (Front) Elastics",
    instructions: "Wear 22 hours a day. Remove only to eat and brush.",
    hookGuide: "Upper front teeth to lower front teeth",
    image: "images/front.png"
  },
  midline: {
    title: "Midline Elastics",
    instructions: "Wear 22 hours a day. Remove only to eat and brush.",
    hookGuide: "Diagonal across the front from upper side to opposite lower side",
    image: "images/midline.png"
  }

};
const params = new URLSearchParams(window.location.search);
const setupKey = params.get("setup") || localStorage.getItem("savedSetup") || "class2";
if (params.get("setup") && elasticSetups[setupKey]) {
  localStorage.setItem("savedSetup", setupKey);
}
const currentSetup = elasticSetups[setupKey] || elasticSetups.class2;

const titleEl = document.getElementById("elastic-title");
const instructionsEl = document.getElementById("elastic-instructions");

if (titleEl && instructionsEl) {
  titleEl.textContent = currentSetup.title;
  instructionsEl.textContent = currentSetup.instructions;
}

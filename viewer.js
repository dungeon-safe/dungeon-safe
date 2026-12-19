// PDF dosya adlarını ve buton yazılarını buradan değiştirebilirsin.
const PDFS = [
  { title: "Insight Check Ranger", file: "homebrew1.pdf" },
  { title: "Martials Overhaul: Fighter", file: "homebrew2.pdf" },
  { title: "Martials Overhaul: Barbarian", file: "homebrew3.pdf" },
  { title: "Martials Overhaul: Monk", file: "homebrew4.pdf" },
  { title: "Martials Overhaul: Rogue", file: "homebrew5.pdf" },
  { title: "Martials Overhaul: Ranger", file: "homebrew6.pdf" },
];

const shelf = document.getElementById("shelf");
const frame = document.getElementById("frame");
const empty = document.getElementById("empty");
const bar = document.getElementById("bar");
const current = document.getElementById("current");
const newTab = document.getElementById("newTab");

PDFS.forEach(({ title, file }) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = title;
  button.setAttribute("aria-pressed", "false");

  button.addEventListener("click", () => {
    const url = "pdfs/" + encodeURIComponent(file);
    shelf.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === button));
    frame.src = url;
    frame.title = title;
    newTab.href = url;
    current.textContent = title;
    empty.hidden = true;
    frame.hidden = false;
    bar.hidden = false;
  });

  shelf.append(button);
});

const containerDiv = document.querySelector("#container");

for (let i = 0; i < 256; i++) {
    const gridDivs = document.createElement("div");
    containerDiv.append(gridDivs);
    gridDivs.classList.add("grid-divs");
};

const hover = document.querySelectorAll(".grid-divs");

for (const div of hover) {
    div.addEventListener("mouseenter", () => {
        div.style.backgroundColor = "black";
    });
};
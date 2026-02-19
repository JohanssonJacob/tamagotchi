function addLog(text) {
    const log = document.getElementById("log");

    const timeStamp = new Date().toLocaleTimeString();

    log.innerHTML += `<p>[${timeStamp}] ${text}</p>`;
}

function getImage(type) {
    return `assets/${type}.png`;
}

function renderPets() {
    const container = document.getElementById("pets");
    container.innerHTML = "";

    pets.forEach((pet) => {

        const petDiv = document.createElement("div");
        petDiv.className = "pet";

        petDiv.innerHTML = `
            <h3>${pet.name}</h3>
            <img src="${getImage(pet.animalType)}">

            <div class="attributes">Energy: ${pet.energy}</div>
            <div class="attributes">Fullness: ${pet.fullness}</div>
            <div class="attributes">Happiness: ${pet.happiness}</div>
        `;


        const napBtn = document.createElement("button");
        napBtn.textContent = "Nap";
        napBtn.addEventListener("click", () => {
            pet.nap();
        });


        const playBtn = document.createElement("button");
        playBtn.textContent = "Play";
        playBtn.addEventListener("click", () => {
            pet.play();
        });

        const eatBtn = document.createElement("button");
        eatBtn.textContent = "Eat";
        eatBtn.addEventListener("click", () => {
            pet.eat();
        });

        petDiv.appendChild(napBtn);
        petDiv.appendChild(playBtn);
        petDiv.appendChild(eatBtn);

        container.appendChild(petDiv);
    });
}
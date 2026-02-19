let pets = [];
document.getElementById("adoptBtn").addEventListener("click", createPet);

async function createPet() {
    if (pets.length >= 4) {
        alert("Max 4 husdjur!");
        return;
    }

    let nameInput = document.getElementById("name").value;
    let animal = document.getElementById("animal").value;

    let name = nameInput || await getRandomName();

    const pet = new Pet(name, animal);
    pets.push(pet);

    addLog(pet.name + " adopted!");
    renderPets();
}

function removePet(pet) {
    addLog(pet.name + " ran away");
    clearInterval(pet.timer);

    let newPets = [];

    for (let i = 0; i < pets.length; i++) {
        if (pets[i] !== pet) {
            newPets.push(pets[i]);
        }
    }

    pets = newPets;

    renderPets();
}
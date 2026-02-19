class Pet {
    constructor(name, animalType) {
        this.name = name;
        this.animalType = animalType;
        this.energy = 50;
        this.fullness = 50;
        this.happiness = 50;

        this.startTimer();
    }

    changeAttributes(energyDiff, fullnessDiff, happinessDiff, message) {
        this.energy += energyDiff;
        this.fullness += fullnessDiff;
        this.happiness += happinessDiff;

        this.minMaxLimit();

        if (message) {
            addLog(message + " " + this.name);
        }
        
        renderPets();
    }

    minMaxLimit() {
        if (this.energy > 100) this.energy = 100;
        if (this.energy < 0) this.energy = 0;

        if (this.fullness > 100) this.fullness = 100;
        if (this.fullness < 0) this.fullness = 0;

        if (this.happiness > 100) this.happiness = 100;
        if (this.happiness < 0) this.happiness = 0;

        if (this.energy === 0 || this.fullness === 0 || this.happiness === 0) {
            removePet(this);
        }
    }

    nap() {
        this.changeAttributes(40, -10, -10, "You took a nap with");
    }

    play() {
        this.changeAttributes(-10, -10, 30, "You played with");
    }

    eat() {
        this.changeAttributes(-15, 30, 5, "You fed");
    }


    startTimer() {
        this.timer = setInterval(() => {
            this.changeAttributes(-10, -10, -10);
        }, 10000);
    }
}
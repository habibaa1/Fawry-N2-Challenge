class Engine {
    constructor() {
        this.internalSpeed = 0;
    }
    increase() { this.internalSpeed += 1; }
    decrease() { this.internalSpeed -= 1; }
}

class GasEngine extends Engine {}
class ElectricEngine extends Engine {}

class HybridEngine extends Engine {
    constructor() {
        super();
        this.gasEngine = new GasEngine();
        this.electricEngine = new ElectricEngine();
    }

    updateStatus(currentSpeed) {
        if (currentSpeed < 50) {
            console.log("Using Electric Engine...");
        } else {
            console.log("Switching to Gas Engine...");
        }
    }
}


class Car {
    constructor(engine) {
        this.engine = engine;
        this.speed = 0;
        this.isStarted = false;
    }

    start() {
        this.isStarted = true;
        this.speed = 0;
        console.log("Car started at speed 0.");
    }

    accelerate() {
        if (!this.isStarted) return console.log("Start the car first!");
        
        if (this.speed < 200) { 
            this.speed += 20; 
            this._syncEngine();
        } else {
            console.log("Max speed reached!");
        }
    }

    brake() {
        if (this.speed >= 20) {
            this.speed -= 20; 
            this._syncEngine();
        }
    }

    stop() {
        if (this.speed === 0) {
            this.isStarted = false;
            console.log("Car stopped.");
        } else {
            console.log("Cannot stop! Slow down to 0 first.");
        }
    }

    _syncEngine() {
        console.log(`Current Speed: ${this.speed} km/h`);
        
        this.engine.internalSpeed = this.speed;

        if (this.engine instanceof HybridEngine) {
            this.engine.updateStatus(this.speed);
        }
    }

    replaceEngine(newEngine) {
        this.engine = newEngine;
        console.log("Engine replaced successfully.");
    }
}


class CarFactory {
    static createCar(type) {
        let engine;
        switch (type.toLowerCase()) {
            case 'gas': engine = new GasEngine(); break;
            case 'electric': engine = new ElectricEngine(); break;
            case 'hybrid': engine = new HybridEngine(); break;
            default: throw new Error("Unknown engine type");
        }
        return new Car(engine);
    }
}



function main() {
    console.log("--- Testing Hybrid Car ---");
    const myCar = CarFactory.createCar('hybrid');
    
    myCar.start();
    
    myCar.accelerate(); 
    myCar.accelerate(); 
    myCar.accelerate(); 
    
    myCar.brake();
    myCar.brake();
    myCar.brake();
    
    myCar.stop();

    console.log("\n--- Testing Engine Replacement ---");
    myCar.replaceEngine(new ElectricEngine());
}

main();
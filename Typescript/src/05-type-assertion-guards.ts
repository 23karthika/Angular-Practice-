//Type assertions
let someValue: unknown = "Hi there!";
let strLength: number = (someValue as string).length;
//or
let strLength2: number = (<string>someValue).length

// Type guards
function processValue(value: string | number) {
    if (typeof value === "string") {
        console.log(`String value: ${value.toUpperCase()}`);
    } else {
        console.log(`Number value: ${value.toFixed(2)}`);
    }
}

class Dog {
    bark(){
    console.log("bark");
    }
}

class Cat {
    meow(){
    console.log("meow");
    }
}

function makeSound(animal: Dog | Cat){
    if(animal instanceof Dog){
        animal.bark();
    }
    else{
        animal.meow();
    }
}

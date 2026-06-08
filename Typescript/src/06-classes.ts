class Person{
    private name: string;
    protected age: number;
    public email: string;

    constructor(name: string, age: number, email: string){
        this.name = name;
        this.age = age;
        this.email = email;
    }

    public greet(): string{
        return `Hello, I am ${this.name} and I am ${this.age}`;
    }

    public getName(): string{
        return this.name;
    }

    public setName(name: string): void{
        this.name = name;
    }
}

class Employee{
    constructor(
        private id: number, 
        public name: string, 
        protected department: string
    ){}

    getDetails(): string{
        return `${this.name} works in ${this.department}`;
    }
}

let karthika = new Employee(1, "Karthika", "Engineering");
console.log(karthika.getDetails());

class Manager extends Employee{
    constructor(
        id: number, 
        name: string, 
        department: string, 
        private teamSize: number)
        {
            super(id, name, department);
        }

    getTeamInfo(): string{
        return `${this.name} manages ${this.teamSize} people`;
    }
}

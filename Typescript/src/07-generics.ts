// Generics in TypeScript
function identity(arg: any){
    return arg;
}

let output1 = identity("Hello, Generics!"); // output1 is of type any
let output2 = identity(56); // output2 is of type any

// The above function works, but it doesn't provide type safety. We can use generics to make it more flexible and type-safe.
function identity2<MyType>(arg: MyType): MyType{
    return arg;
}

let output3 = identity2<string>("Hello, Generics!"); // output1 is of type string
let output4 = identity2<number>(56); // output2 is of type number

// Generic with Arrays
function getFirstElement(arr: any[]){
    return arr[0];
}

let myNum = getFirstElement([1,2,3]);
let myStr = getFirstElement(["a","b","c"]);

// Using Generics with Arrays
function getFirstElement2<T>(arr: T[]): T{
    return arr[0];
}
let myNum2 = getFirstElement2<number>([1,2,3]);
let myStr2 = getFirstElement2<string>(["a","b","c"]);
 
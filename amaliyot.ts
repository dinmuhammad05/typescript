function min(arr: number[]): number {
    return Math.min(...arr);
}

// console.log(min([2,25,26,222])); output : 2

function combineString(words: string[]): string {
    return words.join(",");
}

// console.log(combineString(['salom', 'dunyo'])); output : salom,dunyo

type users = {
    name: string;
    loginTime: Date;
    loggedIn: boolean;
};

function isLogged(user: users): string {
    console.log(user);

    if (user.loggedIn) return "kirgan";

    return "kirmagan";
}

// console.log(isLogged({ name: "Aziz", loginTime: new Date(), loggedIn: true })); output: { name: 'Aziz', loginTime: 2025-08-18T15:13:54.356Z, loggedIn: true } kirgan

type phone = {
    brand: string;
    model: string;
    price: number;
};

function theMostExpinsive(phones: phone[]) {
    let max: number = phones[0].price;
    let mostExpinsive: phone = phones[0];
    for (let i = 0; i < phones.length; i++) {
        if (phones[i].price > max) {
            max = phones[i].price;
            mostExpinsive = phones[i];
        }
    }
    return mostExpinsive;
}

// console.log(theMostExpinsive([{brand:'apple', model:'16 pro max', price:1200}, {brand:'xiomi', model:'12 s', price:1300}])); output: { brand: 'xiomi', model: '12 s', price: 1300 }
type Student = {
    name: string;
    grade: number;
    isActive: boolean;
};

function excellentStudents(students: Student[]): Student[] {
    const result: Student[] = students.filter(
        (student: Student) => student.grade >= 4
    );
    return result;
}

// const allStudents: Student[] = [
//     { name: "Ali", grade: 5, isActive: true },
//     { name: "Vali", grade: 3, isActive: false },
//     { name: "Salim", grade: 4, isActive: true },
// ];

// console.log(excellentStudents(allStudents));
// output: Ali va Salim chiqadi

type Price = string | number;

function priceFormatting(price: Price): string {
    let num: number;

    if (typeof price === "string") {
        num = Number(price);
        if (isNaN(num)) throw new Error("Invalid price format");
    } else {
        num = price;
    }

    return num.toFixed(2); // masalan: 100 → "100.00"
}

// console.log(priceFormatting("100")); // "100.00"
// console.log(priceFormatting(250)); // "250.00"
// console.log(priceFormatting(45.5)); // "45.50"

type Input = string | boolean;

function checkInputValue(input: Input): number | boolean {
    if (input === true || input === false) return input;

    return input.length;
}

// console.log(checkInputValue('salom')); 5
// console.log(checkInputValue(true));  true

function isAdulthood(age:number) :boolean{
    if(age>=18) return true
    
    return false
}

// console.log(isAdulthood(18)); true
// console.log(isAdulthood(17)); false

type Value = string | null | undefined;

function isAvailbleName(value:Value): string{
    if(!value) return 'Mehmom'

    return value
}

// console.log(isAvailbleName(undefined)); Mehmon
// console.log(isAvailbleName('Aziz')); Aziz

function welcome(): void{
    console.log('Welcome to in group N23');
}

// welcome() Welcome to in group N23

function persistentError():never {
     throw new Error("persisten error");
    
}

// persistentError() Error: persisten error


// Qoshimcha misoll

function fibonacci(n: number): number[] {
    let result: number[] = [0, 1]; 

    for (let i = 2; i < n; i++) {
        result[i] = result[i - 1] + result[i - 2]; 
    }

    return result
}

// console.log(fibonacci(8)); 
// [
//   0, 1, 1,  2,
//   3, 5, 8, 13
// ]


// oxirgisi interfeys o'tganizmiz yo'q


class User {
    private name : string
    protected age: number
    constructor(name:string, age:number) {
        this.name = name
        this.age = age
    }
}

const foydalanuvchi = new User("Ali", 25);

// console.log(Object.getOwnPropertyDescriptor(doydalanuvchi, 'name'));{ value: 'Ali', writable: true, enumerable: true, configurable: true }



// console.log(Object.getOwnPropertyDescriptor(doydalanuvchi, 'age'));{ value: 25, writable: true, enumerable: true, configurable: true }

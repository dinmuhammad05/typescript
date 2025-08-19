type User = {
    id: number;
    fullName: string;
    isActive: boolean;
    role: "admin" | "user" | "guest";
};

const Users: User[] = [];

Users.push({ id: 4, fullName: "Aziz", isActive: true, role: "admin" });

Users.push({ id: 8, fullName: "Ali", isActive: false, role: "user" });

Users.push({ id: 1, fullName: "Asomiddin", isActive: false, role: "guest" });

Users.push({ id: 4, fullName: "Ayub", isActive: true, role: "guest" });

Users.push({ id: 4, fullName: "Sug'diyona", isActive: true, role: "admin" });

// console.log(Users);

type Product = {
    name: string;
    price: number;
    discount: number | null;
};

const Products: Product[] = [];

Products.push({ name: "oypon", price: 444, discount: 77 });

Products.push({ name: "laptop", price: 558, discount: null });

Products.push({ name: "television", price: 666, discount: 11 });

// console.log(Products);

type Locatsiya = [latitude: number, longitude: number];

const toshkent: Locatsiya = [41.311081, 69.240562];
const andijon: Locatsiya = [40.78206, 72.34424];
const samarqand: Locatsiya = [39.65417, 66.95972];

const cities: Locatsiya[] = [toshkent, andijon, samarqand];

// console.log(cities);

function calculate(
    a: number,
    b: number,
    operation: "+" | "-" | "*" | "/"
): number | string {
    switch (operation) {
        case "*":
            return a * b;
            break;

        case "+":
            return a + b;
        case "-":
            return a - b;
        case "/":
            if (a == 0 || b == 0) return `nolni bo'lib bo'lib mumkin emas`;

            return a / b;
    }
}

// console.log(calculate(5, 2, '/'));// 2.5
// console.log(calculate(5, 2, '+'));// 7
// console.log(calculate(5, 2, '-'));// 3
// console.log(calculate(5, 2, '*'));// 10
// console.log(calculate(5, 0, '/'));// nolni bo'lib bo'lib mumkin emas

class Animal {
    public name: string;
    protected age: number;
    private turi: string;

    constructor(name: string, age: number, turi: string) {
        this.name = name;
        this.age = age;
        this.turi = turi;
    }

    // getInfo() metodi: "Name: Balto, Age: 4, Type: dog"

    public get info(): string {
        return `name:${this.name},age:${this.age},turi:${this.turi}`;
    }
}

let animal = new Animal("Balto", 55, "dog");
// console.log(animal.info);//name:Balto,age:55,turi:dog

animal = new Animal("sugdiyona", 55, "camel");
// console.log(animal.info);//name:sugdiyona,age:55,turi:camel

animal = new Animal("usha", 55, "chicken");
// console.log(animal.info);//name:usha,age:55,turi:chicken

class BankAccount {
    readonly accountNumber: number;
    private balance: number;
    static bankName: string;
    constructor(accountNumber: number, balance: number, bankName: string) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        BankAccount.bankName = bankName;
    }
    //  Getter va Setter orqali balansni olish va
    // o‘zgartirish

    public get info(): string {
        return `account: ${this.accountNumber}, balance: ${this.balance}, name: ${BankAccount.bankName}`;
    }

    public set addBalance(sum: number) {
        if (sum >= 0) this.balance += sum;
    }

    
    public set subtactBalance(sum : number) {
        if (sum >= 0) this.balance -= sum;
    }
    
}

const bank = new BankAccount(20050901, 555555, 'IYMAN')

bank.addBalance = 5
// console.log(bank.info); // account: 20050901, balance: 555560, name: IYMAN

bank.subtactBalance = 10
// console.log(bank.info) //account: 20050901, balance: 555550, name: IYMAN



enum STATUS {
  ACTIVE = "active",
  INACTIVE = "inactive",
  BLOCKED = "blocked",
}

interface Users {
  id: number;
  username: string;
  email: string;
  status: STATUS; 
}

const user1: Users = {
  id: 1,
  username: "dinmuhammad",
  email: "dinmuhammad@example.com",
  status: STATUS.ACTIVE,
};

// console.log(user1);
// {
//   id: 1,
//   username: 'dinmuhammad',
//   email: 'dinmuhammad@example.com',
//   status: 'active'
// }


function wrapInArray<T>(params:T): [T] {
    return [params]
}

// console.log(wrapInArray<number>(5)) // [5]
// console.log(wrapInArray<string>("hello")) // ["hello"]
// console.log(wrapInArray<boolean>(true)) // [true]
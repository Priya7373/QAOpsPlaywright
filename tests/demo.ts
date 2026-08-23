let message : string= "hello"
let age : number = 24;
console.log(age);
let isactive : boolean = true;
let numarray : number[] = [1, 2, 3];
let stringarray : string[] = ['priya', 'vishvaa', 'preeshini', 'preeshvaa'];
console.log(stringarray);
let data : any = "priya";
data = 24;
console.log(data);

function add(a:number,b:number): number{
    return a+b;
}

console.log(add(3,4))

let user:{name:string, age:number} = {name:'priya', age: 27};
user.name = 'vishvaa';
console.log(user.name);
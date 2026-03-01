class Student {
    constructor(name, age , marks){
        this.name = name;
        this.age = age;
        this.marks = marks;
    }
    talk(){
        console.log(`hi my name is ${this.name}`)
    }
}

let stu1 = new Student("Nithin",19,99);
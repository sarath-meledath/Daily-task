class Student {
constructor(name) {
this.name = name;
}
greet() {
console.log(`Hello, ${this.name}`);
}
}
const s1 = new Student("Alice");
s1.greet();

// A.  output: Hello, Alice

// B. Value of this.name = Alice

// C. Object here = Student{name: "Alice"}

// D. Purpose of new keyword = new is used to create an object from a class.
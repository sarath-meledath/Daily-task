class Student {
  constructor(name, course) {
    this.name = name;
    this.course = course;
  }

  introduce() {
    console.log(`My name is ${this.name} and I am studying ${this.course}.`);
  }
}

const student1 = new Student("Sarath", "BCA");
const student2 = new Student("Rahul", "BCom");

student1.introduce();
student2.introduce();
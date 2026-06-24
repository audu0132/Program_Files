// class Employee {
//     constructor(salary, name) {
//         this.salary = salary;
//         this.name = name;
//     }
//     displaySalary() {
//         console.log(`My Salary: ${this.salary}.My name: ${this.name}`);
//     }
// }
// let obj1 = new Employee('10000','Audumbar'); 
// obj1.displaySalary(); 
var Car = /** @class */ (function () {
    function Car(Model) {
        this.Model = Model;
    }
    Car.prototype.displayModel = function () {
        console.log('Car Model Name: ${this.model}');
    };
    return Car;
}());
var obj1 = new Model('Mustang');
obj1.displayModel();

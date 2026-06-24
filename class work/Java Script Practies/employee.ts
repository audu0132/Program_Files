class Employee {
    constructor(salary, name) {
        this.salary = salary;
        this.name = name;
    }

    displaySalary() {
        console.log(`My Salary: ${this.salary}.My name: ${this.name}`);
    }
}

let obj1 = new Employee('10000','Audumbar'); 
obj1.displaySalary(); 




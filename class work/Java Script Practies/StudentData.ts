abstract class StudentData{
   displayStudentData(){
    console.log('hii I am')
   }
   
}

// StudentData obj1 = new StudentData();

class StudentDataInfo extends StudentData{
    displayStudentData(): void {
        console.log('hii')
    }
}
let stud = new StudentDataInfo()
stud.displayStudentData()

console.log("hello world")
let student_name="pradeep"
console.log("Student name is: "+student_name)
let student_age=21
let course_name="Python full stack"
console.log("Student age is: "+student_age,"Course name is: "+course_name)
let fee=10000
let discount=10
let discounted_fee=fee - (fee*discount/100)
console.log("Discounted fee is: "+discounted_fee)

let age=18
if(age>=18){
    console.log("Eligible for admission")
}
else{
    console.log("Not eligible foradmission")
}
const pi=3.14
console.log("Value of pi is: " +pi)
let student={
    name:"pradeep",
    age:21,
    course:"Python Full Stack",
    fee:10000
}
console.log("Student details: ",student)

function greetstudent(name){
    console.log("Hello" + name +",welcome to NRIIT Learning Management System")
}
greetstudent(student_name)



for (let i = 0; i < 3; i++) {
    console.log("Hello");
}
let number = 0;
number++;
console.log(number);
number += 1;
console.log(number);
let count = 1;
while (count <= 3) {
    console.log(count);
    count++;
}
const studentNames = ["Anna", "Ken", "Mika"];
console.log(studentNames);
console.log(studentNames[0]);
console.log(studentNames[1]);
console.log(studentNames[2]);
console.log(studentNames[5]);
console.log(studentNames.length);
console.log(studentNames.length - 1);
studentNames[1] = "John";
console.log(studentNames);
studentNames.push("Tom");
console.log(studentNames);
studentNames.pop();
console.log(studentNames);
studentNames.unshift("David");
console.log(studentNames);
studentNames.shift();
console.log(studentNames);
studentNames.push("Sarah");
studentNames[0] = "Mike";
console.log(studentNames);
for (let i = 0; i < studentNames.length; i++) {
    console.log(studentNames[i]);
}
let i = 0;
while (i < studentNames.length) {
    console.log(studentNames[i]);
    i++;
}
function greetStudent(name) {
    console.log("Hello, " + name);
}
for (let i = 0; i < studentNames.length; i++) {
    greetStudent(studentNames[i]);
}
const tasks = ["Study", "Homework", "Submit Report"];
console.log(tasks[0]);
console.log(tasks[1]);
console.log("Number of tasks: " + tasks.length);
tasks.push("Review JavaScript");
console.log(tasks);
tasks.pop();
console.log(tasks);
console.log("For Loop:");
for (let i = 0; i < tasks.length; i++) {
    console.log(tasks[i]);
}
console.log("While Loop:");
let j = 0;
while (j < tasks.length) {
    console.log(tasks[j]);
    j++;
}
console.log(tasks[tasks.length - 1]);
tasks[0] = "Practice Coding";
console.log(tasks);
tasks.push("Learn JavaScript");
console.log(tasks);
const subjects = ["HTML", "CSS", "JavaScript"];
for (let k = 0; k < subjects.length; k++) {
    console.log(subjects[k]);
}

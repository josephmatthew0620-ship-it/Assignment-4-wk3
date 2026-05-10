// Personal Information Object
const student = {
    name: "Matthew Joseph",
    age: 20,
    major: "Computer Science",
    softSkills: ["communication", "teamwork", "problem-solving"],
    hardSkills: ["programming", "data analysis", "machine learning"],
    hobbies: ["coding", "gaming", "traveling"],
    city: "Lagos"
};

//10 different operations to be logged using the personal information object
//string methods
console.log("Student's Name in Uppercase:", student.name.toUpperCase());
//arithemetic operations
console.log("Student's Age + 5:", student.age + 5);
console.log("Student's Age - 2:", student.age - 2);
//type of checking
console.log("Type of Student's Age:", typeof student.age);
console.log("Type of Student's Name:", typeof student.name);
//comparison operations
console.log("Is Student's Age greater than 18?", student.age > 18);
console.log("Is Student's Major 'Computer Science'?", student.major === "Computer Science");
//skills array
console.log(`Student's Skills: ${[...student.softSkills, ...student.hardSkills]}`);
console.log("Student's Skills (using spread operator):", [...student.softSkills, ...student.hardSkills]);
console.log(`Student's Skills: ${student.softSkills}`)

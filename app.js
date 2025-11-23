var students = ["Ali", "Ahmed", "Sara"];
var scores = [450, 380, 490];
var totalMarks = 500;

for (var i = 0; i < students.length; i++) {
    var percentage = (scores[i] / totalMarks) * 100;
    console.log("Score of " + students[i] + " is " + scores[i] + 
                   ". Percentage: " + percentage + "%");
}


var scores = [320, 230, 480, 120];
scores.sort();
console.log(scores);


var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(0, 3);
console.log(selectedCities);



var stack = [];
stack.push("Keyboard");
stack.push("Mouse");
stack.push("Printer");

console.log(stack.pop() );
console.log(stack.pop() );
console.log(stack.pop() );

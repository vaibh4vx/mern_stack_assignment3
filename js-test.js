let marks = [78, 45, 32, 90, 65];

console.log("Original Marks:", marks.join(", "));

console.log("All Student Marks:");
marks.forEach(function(mark) {
    console.log(mark);
});


let passedStudents = marks.filter(function(mark) {
    return mark >= 40;
});


let updatedMarks = marks.map(function(mark) {
    return mark + 5;
});


function calculateAverage() {
    let total = marks.reduce(function(acc, mark) {
        return acc + mark;
    }, 0);

    return total / marks.length;
}


console.log("Passed Students:", passedStudents.join(", "));
console.log("Updated Marks:", updatedMarks.join(", "));
console.log("Average Marks:", calculateAverage());






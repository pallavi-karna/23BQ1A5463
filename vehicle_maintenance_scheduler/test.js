const { knapsack } = require("./scheduler");

const tasks = [
    { TaskID: "A", Duration: 5, Impact: 9 },
    { TaskID: "B", Duration: 4, Impact: 2 },
    { TaskID: "C", Duration: 4, Impact: 9 }
];

const result = knapsack(tasks, 10);

console.log("Maximum Impact:", result.maxImpact);
console.log("Selected Tasks:");
console.log(result.selectedTasks);
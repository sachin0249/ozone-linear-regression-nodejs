const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let x = []; // altitude
let y = []; // ozone ratio

rl.question("Enter number of observations (n): ", (n) => {
    n = parseInt(n);

    function takeInput(i) {
        if (i < n) {
            rl.question(`Enter altitude x${i+1}: `, (xi) => {
                rl.question(`Enter ozone ratio y${i+1}: `, (yi) => {
                    x.push(parseFloat(xi));
                    y.push(parseFloat(yi));
                    takeInput(i + 1);
                });
            });
        } else {
            calculate(n);
        }
    }

    takeInput(0);
});

function calculate(n) {
    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;

    for (let i = 0; i < n; i++) {
        sumX += x[i];
        sumY += y[i];
        sumXY += x[i] * y[i];
        sumX2 += x[i] * x[i];
    }

    // Slope (m)
    let m = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);

    // Intercept (b)
    let b = (sumY * sumX2 - sumX * sumXY) / (n * sumX2 - sumX * sumX);

    console.log("\nLinear Model: y = mx + b");
    console.log("Slope (m):", m.toFixed(4));
    console.log("Intercept (b):", b.toFixed(4));

    rl.close();
}

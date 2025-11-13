function computeFactorial() {
    const input = document.getElementById('factInput').value;
    let n = Number(input);
    const out = document.getElementById('factResult');

    if (!Number.isFinite(n) || n < 0 || !Number.isInteger(n)) {
        out.textContent = 'Result: Please enter a non-negative integer.';
        return;
    }

    let i = 1;
    let result = 1;
    while (i <= n) {
        result *= i;
        i++;
    }

    out.textContent = `Result: ${n}! = ${result}`;
}

function computeSum() {
    const input = document.getElementById('sumInput').value;
    let n = Number(input);
    const out = document.getElementById('sumResult');

    if (!Number.isFinite(n) || n < 1 || !Number.isInteger(n)) {
        out.textContent = 'Result: Please enter an integer >= 1.';
        return;
    }

    let i = 1;
    let sum = 0;
    do {
        sum += i;
        i++;
    } while (i <= n);

    out.textContent = `Result: sum of 1..${n} = ${sum}`;
}

function computeAverage() {
    const input = document.getElementById('avgInput').value;
    let n = Number(input);
    const out = document.getElementById('avgResult');

    if (!Number.isFinite(n) || n < 1 || !Number.isInteger(n)) {
        out.textContent = 'Result: Please enter an integer >= 1.';
        return;
    }

    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }

    const avg = sum / n;
    out.textContent = `Result: average of 1..${n} = ${avg}`;
}

let payrollList = [];

function addEmployee() {
    const empName = document.getElementById('empName').value.trim();
    const daysWorked = parseFloat(document.getElementById('daysWorked').value);
    const dailyRate = parseFloat(document.getElementById('dailyRate').value);
    const deductionAmount = parseFloat(document.getElementById('deductionAmount').value);

    // Validation
    if (!empName) {
        alert('Please enter an employee name.');
        return;
    }
    if (isNaN(daysWorked) || daysWorked < 0) {
        alert('Please enter a valid number of days worked.');
        return;
    }
    if (isNaN(dailyRate) || dailyRate < 0) {
        alert('Please enter a valid daily rate.');
        return;
    }
    if (isNaN(deductionAmount) || deductionAmount < 0) {
        alert('Please enter a valid deduction amount.');
        return;
    }

    const grossPay = daysWorked * dailyRate;
    const netPay = grossPay - deductionAmount;

    const employee = {
        name: empName,
        daysWorked: daysWorked,
        dailyRate: dailyRate,
        grossPay: grossPay,
        deductionAmount: deductionAmount,
        netPay: netPay
    };

    payrollList.push(employee);

    document.getElementById('empName').value = '';
    document.getElementById('daysWorked').value = '';
    document.getElementById('dailyRate').value = '';
    document.getElementById('deductionAmount').value = '';

    updateTable();
}

function deleteEmployee() {
    const lineNumberInput = document.getElementById('lineNumber').value.trim();
    
    if (!lineNumberInput) {
        alert('Please enter a line number.');
        return;
    }

    const lineNumber = parseInt(lineNumberInput);

    if (isNaN(lineNumber) || lineNumber < 1 || lineNumber > payrollList.length) {
        alert(`Please enter a valid line number between 1 and ${payrollList.length}.`);
        return;
    }

    const employeeName = payrollList[lineNumber - 1].name;
    if (!confirm(`Are you sure you want to delete "${employeeName}" (Line ${lineNumber})?`)) {
        return;
    }

    payrollList.splice(lineNumber - 1, 1);

    document.getElementById('lineNumber').value = '';

    updateTable();

    alert(`Employee at line ${lineNumber} has been deleted.`);
}

function updateTable() {
    const tbody = document.getElementById('payrollBody');
    const emptyMessage = document.getElementById('emptyMessage');

    tbody.innerHTML = '';

    if (payrollList.length === 0) {
        emptyMessage.classList.add('show');
        return;
    }

    emptyMessage.classList.remove('show');

    payrollList.forEach((employee, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${employee.name}</td>
            <td>${employee.daysWorked}</td>
            <td>₱${employee.dailyRate.toFixed(2)}</td>
            <td>₱${employee.grossPay.toFixed(2)}</td>
            <td>₱${employee.deductionAmount.toFixed(2)}</td>
            <td>₱${employee.netPay.toFixed(2)}</td>
        `;
        tbody.appendChild(row);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    updateTable();
});

let display = document.getElementById("display");
let calculation = "";

function addNumber(num) {
	calculation += num.toString();
	display.value = calculation;
}

function addOperator(operator) {
	calculation += operator;
	display.value = calculation;
}

function clearDisplay() {
	calculation = "";
	display.value = calculation;
}

function backspace() {
	calculation = calculation.slice(0, -1);
	display.value = calculation;
}

function calculate() {
	try {
		let result = eval(calculation);
		display.value = result;
		calculation = result.toString();
	} catch (error) {
		display.value = "Error";
		calculation = "";
	}
}
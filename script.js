const display = document.getElementById('res');

// Add value to display
function Solve(val) {
   display.value += val;
}

// Evaluate expression
function Result() {
   try {
      display.value = eval(display.value);
   } catch (e) {
      display.value = "Error";
   }
}

// Clear display
function Clear() {
   display.value = '';
}

// Remove last character
function Back() {
   display.value = display.value.slice(0, -1);
}

// ✅ Keyboard Support
document.addEventListener("keydown", (event) => {
   if (!isNaN(event.key) || ['+', '-', '*', '/', '%', '.'].includes(event.key)) {
      Solve(event.key);
   } else if (event.key === "Enter") {
      event.preventDefault();
      Result();
   } else if (event.key === "Backspace") {
      Back();
   } else if (event.key.toLowerCase() === "c") {
      Clear();
   }
});

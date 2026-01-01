const result = document.getElementById("result");
const history = document.getElementById("history");
const buttons = document.querySelectorAll(".buttons button");
const themeBtn = document.getElementById("themeToggle");

let expression = "";

/* Calculator logic */
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.innerText;

    if (value === "AC") {
      expression = "";
      result.value = "";
      history.innerText = "";
    }
    else if (value === "⌫") {
      expression = expression.slice(0, -1);
      result.value = expression;
    }
    else if (value === "=") {
      try {
        history.innerText = expression;
        expression = eval(expression).toString();
        result.value = expression;
      } catch {
        result.value = "Error";
        expression = "";
      }
    }
    else {
      expression += value;
      result.value = expression;
    }
  });
});

/* ⌨️ Keyboard support */
document.addEventListener("keydown", e => {
  if ("0123456789+-*/.".includes(e.key)) {
    expression += e.key;
    result.value = expression;
  }
  if (e.key === "Enter") {
    document.querySelector(".equal").click();
  }
  if (e.key === "Backspace") {
    document.querySelector(".delete").click();
  }
});

/* 🌙 Theme toggle */
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeBtn.innerText = "☀️";
  } else {
    themeBtn.innerText = "🌙";
  }
});

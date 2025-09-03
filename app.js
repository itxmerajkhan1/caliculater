
// app.js
    let display = document.getElementById("display");

    function appendValue(value) {
      display.value += value;
    }

    function clearDisplay() {
      display.value = "";
    }

    function calculate() {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = "Error";
      }
    }

    function backspace() {
      display.value = display.value.slice(0, -1);
    }
    function toggleSign() {
        if (display.value.startsWith('-')) {    
            display.value = display.value.slice(1);
        } else {
            display.value = '-' + display.value;
        }   
    }
    function squareRoot() {
        try {
            display.value = Math.sqrt(eval(display.value));
        } catch {
            display.value = "Error";
        }   
    }

    function percentage() {
        try {
            display.value = eval(display.value) / 100;
        } catch {
            display.value = "Error";
        }
    }
    function sinFunction() {
        try {
            display.value = Math.sin
(eval(display
.value));
        } catch {
            display.value = "Error";
        }
    }
    function cosFunction() {
        try {
            display.value = Math.cos(eval(display.value));
        }
        catch {
            display.value = "Error";
        }
    }
    function tanFunction() {
        try {
            display.value = Math.tan(eval(display.value));
        }       
        catch {
            display.value = "Error";
        }   
    }


  
let input = document.querySelector("#inputbox");
let buttons = document.querySelectorAll("button");

let string = "";

window.addEventListener("keydown", function (e) {
    if (e.key === "=" || e.key === "Enter") {
        string = eval(string);
    } else if (e.key === "D") {
        string = "";
    } else if (e.key === "Backspace") {
        string = string.substring(0, string.length - 1);
    } else if ("0123456789+-*/.".includes(e.key)) {
        string += e.key;
    }
    input.value = string;
});

buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        if(e.target.innerHTML == '='){
            string = eval(string);
        }

        else if(e.target.innerHTML=='AC'){
            string = '';
        }
        else if(e.target.innerHTML=='DEL'){
            string = string.substring(0, string.length-1);
        }

        else{
            string += e.target.innerHTML;
        }
        input.value = string;
    })
});
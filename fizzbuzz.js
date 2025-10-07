"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fizzBuzz = function (num) {
    for (var i = 1; i <= num; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log(i + " = FizzBuzz");
        }
        else if (i % 3 === 0) {
            console.log(i + " = Fizz");
        }
        else if (i % 5 === 0) {
            console.log(i + " = Buzz");
        }
        else {
            console.log(i);
        }
    }
};
console.log(fizzBuzz(100));

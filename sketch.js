// ADS2 Mid-term Coursework
// Postfix++ Calculator Implementation

class PostfixCalculator {
    constructor() {
        this.stack = [];
        this.symbolTable = new Array(26).fill(null);
    }

    // Convert variable name A-Z into array index 0-25
    variableIndex(name) {
        return name.charCodeAt(0) - "A".charCodeAt(0);
    }

    // Check if token is a valid variable A-Z
    isVariable(token) {
        return /^[A-Z]$/.test(token);
    }

    // Check if token is a number
    isNumber(token) {
        return !isNaN(token) && token.trim() !== "";
    }

    // Check if token is an arithmetic operator
    isOperator(token) {
        return ["+", "-", "*", "/"].includes(token);
    }

    // Get the actual value of a stack item
    getValue(item) {
        if (typeof item === "number") {
            return item;
        }

        if (item.type === "variable") {
            let index = this.variableIndex(item.name);
            let value = this.symbolTable[index];

            if (value === null) {
                throw new Error("Variable " + item.name + " is undefined.");
            }

            return value;
        }

        throw new Error("Invalid stack item.");
    }

    // Perform arithmetic calculation
    applyOperator(operator) {
        if (this.stack.length < 2) {
            throw new Error("Not enough operands for operator " + operator);
        }

        let second = this.getValue(this.stack.pop());
        let first = this.getValue(this.stack.pop());

        let result;

        if (operator === "+") {
            result = first + second;
        } else if (operator === "-") {
            result = first - second;
        } else if (operator === "*") {
            result = first * second;
        } else if (operator === "/") {
            if (second === 0) {
                throw new Error("Division by zero is not allowed.");
            }
            result = first / second;
        }

        this.stack.push(result);
    }

    // Handle assignment operator =
    assignVariable() {
        if (this.stack.length < 2) {
            throw new Error("Not enough operands for assignment.");
        }

        let valueItem = this.stack.pop();
        let variableItem = this.stack.pop();

        if (!variableItem || variableItem.type !== "variable") {
            throw new Error("Left side of assignment must be a variable.");
        }

        let value = this.getValue(valueItem);
        let index = this.variableIndex(variableItem.name);

        this.symbolTable[index] = value;

        // Assignment statements return an empty stack
        this.stack = [];
    }

    // Evaluate one line of Postfix++ code
    evaluate(line) {
        this.stack = [];

        let tokens = line.trim().split(/\s+/);

        if (line.trim() === "") {
            return [];
        }

        for (let token of tokens) {
            if (this.isNumber(token)) {
                this.stack.push(Number(token));
            } 
            else if (this.isVariable(token)) {
                this.stack.push({
                    type: "variable",
                    name: token
                });
            } 
            else if (this.isOperator(token)) {
                this.applyOperator(token);
            } 
            else if (token === "=") {
                this.assignVariable();
            } 
            else {
                throw new Error("Unknown token: " + token);
            }
        }

        return this.stack.map(item => this.getValue(item));
    }

    // Display symbol table values
    getSymbolTable() {
        let table = {};

        for (let i = 0; i < 26; i++) {
            let variableName = String.fromCharCode("A".charCodeAt(0) + i);
            table[variableName] = this.symbolTable[i];
        }

        return table;
    }
}
// Функция priority позволяет получить 
// значение приоритета для оператора.
// Возможные операторы: +, -, *, /.

function priority(operation) {
    if (operation == '+' || operation == '-') {
        return 1;
    } else {
        return 2;
    }
}

// Проверка, является ли строка str числом.
function isNumeric(str) {
    return /^\d+(\.\d+){0,1}$/.test(str);
}

// Проверка, является ли строка str цифрой.
function isDigit(str) {
    return /^\d{1}$/.test(str);
}

// Проверка, является ли строка str оператором.
function isOperation(str) {
    return /^[\+\-\*\/]{1}$/.test(str);
}

// Функция tokenize принимает один аргумент -- строку
// с арифметическим выражением и делит его на токены 
// (числа, операторы, скобки). Возвращаемое значение --
// массив токенов.

function tokenize(str) {
    let tokens = [];
    let lastNumber = '';

    for (let char of str) {
        if (isDigit(char) || char === '.') {
            lastNumber += char;
        } else {
            if (lastNumber.length > 0) {
                tokens.push(lastNumber);
                lastNumber = '';
            }
        }

        if (isOperation(char) || char === '(' || char === ')') {
            tokens.push(char);
        }
    }

    if (lastNumber.length > 0) {
        tokens.push(lastNumber);
    }

    return tokens;
}

// Функция compile принимает один аргумент -- строку
// с арифметическим выражением в инфиксной нотации
// и преобразует его в обратную польскую нотацию.

function compile(str) {
    let out = [];
    let stack = [];

    for (let token of tokenize(str)) {
        if (isNumeric(token)) {
            out.push(token);
        } else if (isOperation(token)) {
            while (
                stack.length > 0 &&
                isOperation(stack[stack.length - 1]) &&
                priority(stack[stack.length - 1]) >= priority(token)
            ) {
                out.push(stack.pop());
            }
            stack.push(token);
        } else if (token === '(') {
            stack.push(token);
        } else if (token === ')') {
            while (stack.length > 0 && stack[stack.length - 1] !== '(') {
                out.push(stack.pop());
            }
            stack.pop(); // удаляем '('
        }
    }

    while (stack.length > 0) {
        out.push(stack.pop());
    }

    return out.join(' ');
}

// Функция evaluate принимает строку в ОПН
// и вычисляет результат

function evaluate(str) {
    let stack = [];
    let tokens = str.split(/\s+/);

    for (let token of tokens) {
        if (isNumeric(token)) {
            stack.push(parseFloat(token));
        } else if (isOperation(token)) {
            let b = stack.pop();
            let a = stack.pop();
            let result;

            switch (token) {
                case '+':
                    result = a + b;
                    break;
                case '-':
                    result = a - b;
                    break;
                case '*':
                    result = a * b;
                    break;
                case '/':
                    result = a / b;
                    break;
            }

            stack.push(result);
        }
    }

    return stack.pop();
}

// Обработчик кликов калькулятора

function clickHandler(event) {
    let target = event.target;
    let screen = document.querySelector('.screen');

    if (
        target.classList.contains('digit') ||
        target.classList.contains('operation') ||
        target.classList.contains('bracket')
    ) {
        screen.textContent += target.textContent;
    }

    if (target.classList.contains('clear')) {
        screen.textContent = '';
    }

    if (target.classList.contains('result')) {
        try {
            let expression = screen.textContent;
            let rpn = compile(expression);
            let value = evaluate(rpn);
            screen.textContent = value.toFixed(2);
        } catch (e) {
            screen.textContent = 'Error';
        }
    }
}

// Назначение обработчиков событий

window.onload = function () {
    document.body.addEventListener('click', clickHandler);
};

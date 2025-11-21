const DomElement = function (selector, height, width, bg, fontSize) {
    this.selector = selector;
    this.height = height;
    this.width = width;
    this.bg = bg;
    this.fontSize = fontSize;
}

DomElement.prototype.createElement = function () {
    let element;

    if (this.selector[0] === '.') {
        element = document.createElement('div')
        element.className = this.selector.slice(1);
    } else if (this.selector[0] === '#') {
        element = document.createElement('p')
        element.id = this.selector.slice(1);
    }

    element.style.cssText = `
    height: ${this.height}; 
    width: ${this.width}; 
    background: ${this.bg}; 
    font-size: ${this.fontSize};
`;

    element.textContent = "ООП - наследование, прототипы, конструкторы и классы";

    document.body.append(element)
}

// Усложненное задание

const NewElement = function (selector, height, width, bg, fontSize, position) {
    DomElement.call(this, selector, height, width, bg, fontSize);
    this.position = position;
}

NewElement.prototype = Object.create(DomElement.prototype);
NewElement.prototype.constructor = NewElement;

NewElement.prototype.createElement = function () {
    DomElement.prototype.createElement.call(this);

    const element = document.querySelector(this.selector);
    element.style.position = this.position;
    element.textContent = "";
}

document.addEventListener('DOMContentLoaded', function () {
    // Основное задание
    const element1 = new DomElement('.block', '100px', '200px', 'red', '16px');
    element1.createElement();

    // Усложненное задание
    const element2 = new NewElement('.sqr', '100px', '100px', 'green', '16px', 'absolute');
    element2.createElement();

    document.addEventListener('keydown', (e) => {
        const square = document.querySelector('.sqr');
        const rect = square.getBoundingClientRect();

        if (e.key === 'ArrowUp') {
            square.style.top = (rect.top - 10) + 'px';
        } else if (e.key === 'ArrowDown') {
            square.style.top = (rect.top + 10) + 'px';
        } else if (e.key === 'ArrowLeft') {
            square.style.left = (rect.left - 10) + 'px';
        } else if (e.key === 'ArrowRight') {
            square.style.left = (rect.left + 10) + 'px';
        }
    });
});
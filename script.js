let rows = 6;
let cols = 6;
let cinema = [];
let alphabet = [];
let div = document.createElement("div");

for (let i = 0; i < cols-1; i++) {
    let span = document.createElement("span");
    span.classList.add("header");
    alphabet[i] = String.fromCharCode(65 + i);
    span.textContent = ` ${alphabet[i]} `;
    div.appendChild(span);
    document.body.appendChild(div);
}

for (let i = 1; i < rows; i++) {
    cinema[i] = [];
    let div = document.createElement("div");
    for (let j = 1; j < cols; j++) {
        cinema[i][j] = `${j}`;
        let span = document.createElement("span");
        span.onclick = function() {
            this.classList.toggle("seatChoosen");
            this.classList.toggle("seat");
        };
        span.classList.add("seat");
        span.textContent = ` ${cinema[i][j]} `;
        div.appendChild(span);
    }
    document.body.appendChild(div);
}


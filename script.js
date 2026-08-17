// create div grid
let container = document.querySelector('.container');
for (let i = 0; i < 16; i++) {
    let row = document.createElement('div');
    row.className = 'row';
    for (let j = 0; j < 16; j++) {
        let columnDiv = document.createElement('div');
        columnDiv.className = 'column-div';
        columnDiv.addEventListener('mouseenter', (e) => {
            columnDiv.style.backgroundColor = 'red';
        });

        row.appendChild(columnDiv);
    }
    container.appendChild(row);
}

let sizeButton = document.querySelector('#size-button');

sizeButton.addEventListener('click', (e) => {
    let gridSize = +prompt('Enter a new grid size');
    if (gridSize > 100 || gridSize < 1) {
        while (gridSize > 100 || gridSize < 1) {
            gridSize = +prompt('Please enter a value between 1 and 100');
        }
    }
    
    // delete existing child nodes
    container.replaceChildren();

    for (let i = 0; i < gridSize; i++) {
        let row = document.createElement('div');
        row.className = 'row';
        for (let j = 0; j < gridSize; j++) {
            let columnDiv = document.createElement('div');
            columnDiv.className = 'column-div';
            columnDiv.addEventListener('mouseenter', (e) => {
                columnDiv.style.backgroundColor = 'red';
            });

            row.appendChild(columnDiv);
    }
    container.appendChild(row);
}
});
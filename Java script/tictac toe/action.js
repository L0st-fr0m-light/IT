let currentPlayer = 'X';
let gameActive = true;
let Xwins = 0;
let Owins = 0;

const cells = [
    document.getElementById('1'),
    document.getElementById('2'),
    document.getElementById('3'),
    document.getElementById('4'),
    document.getElementById('5'),
    document.getElementById('6'),
    document.getElementById('7'),
    document.getElementById('8'),
    document.getElementById('9')
    ];

cells.forEach(cell => {
cell.addEventListener("click", cellclicked);
});

function cellclicked(event) {
    if(!gameActive || event.target.textContent != ''){
        return;
    }

    event.target.textContent = currentPlayer;
    event.target.style.color = currentPlayer === 'X' ? 'white' : 'whitesmoke';

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';

    checkForWinner();
}

function checkForWinner() {

    const wincondition = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];


    if (cells[0].textContent === 'X' && cells[1].textContent === 'X' && cells[2].textContent === 'X') {
        Xwins++;
        document.getElementById('X-wins').textContent = Xwins;
        gameActive = false;
        resetBoard();
        showPopup("X wins!");
        return;
    }
    else if (cells[0].textContent === 'O' && cells[1].textContent === 'O' && cells[2].textContent === 'O') {
        Owins++;
        document.getElementById('O-wins').textContent = Owins;
        gameActive = false;
        resetBoard();
        showPopup("O wins!");
        return;
    }

    if (cells[3].textContent === 'X' && cells[4].textContent === 'X' && cells[5].textContent === 'X') {
        Xwins++;
        document.getElementById('X-wins').textContent = Xwins;
        gameActive = false;
        resetBoard();
        showPopup("X wins!");
        return;
    }
    else if (cells[3].textContent === 'O' && cells[4].textContent === 'O' && cells[5].textContent === 'O') {
        Owins++;
        document.getElementById('O-wins').textContent = Owins;
        gameActive = false;
        resetBoard();
        showPopup("O wins!");
        return;
    }

    if (cells[6].textContent === 'X' && cells[7].textContent === 'X' && cells[8].textContent === 'X') {
        Xwins++;
        document.getElementById('X-wins').textContent = Xwins;
        gameActive = false;
        resetBoard();
        showPopup("X wins!");
        return;
    }
    else if (cells[6].textContent === 'O' && cells[7].textContent === 'O' && cells[8].textContent === 'O') {
        Owins++;
        document.getElementById('O-wins').textContent = Owins;
        gameActive = false;
        resetBoard();
        showPopup("O wins!");
        return;
    }

    if (cells[0].textContent === 'X' && cells[3].textContent === 'X' && cells[6].textContent === 'X') {
        Xwins++;
        document.getElementById('X-wins').textContent = Xwins;
        gameActive = false;
        resetBoard();
        showPopup("X wins!");
        return;
    }
    else if (cells[0].textContent === 'O' && cells[3].textContent === 'O' && cells[6].textContent === 'O') {
        Owins++;
        document.getElementById('O-wins').textContent = Owins;
        gameActive = false;
        resetBoard();
        showPopup("O wins!");
        return;
    }

    if (cells[1].textContent === 'X' && cells[4].textContent === 'X' && cells[7].textContent === 'X') {
        Xwins++;
        document.getElementById('X-wins').textContent = Xwins;
        gameActive = false;
        resetBoard();
        showPopup("X wins!");
        return;
    }
    else if (cells[1].textContent === 'O' && cells[4].textContent === 'O' && cells[7].textContent === 'O') {
        Owins++;
        document.getElementById('O-wins').textContent = Owins;
        gameActive = false;
        resetBoard();
        showPopup("O wins!");
        return;
    }

    if (cells[2].textContent === 'X' && cells[5].textContent === 'X' && cells[8].textContent === 'X') {
        Xwins++;
        document.getElementById('X-wins').textContent = Xwins;
        gameActive = false;
        resetBoard();
        showPopup("X wins!");
        return;
    }
    else if (cells[2].textContent === 'O' && cells[5].textContent === 'O' && cells[8].textContent === 'O') {
        Owins++;
        document.getElementById('O-wins').textContent = Owins;
        gameActive = false;
        resetBoard();
        showPopup("O wins!");
        return;
    }

    if (cells[0].textContent === 'X' && cells[4].textContent === 'X' && cells[8].textContent === 'X') {
        Xwins++;
        document.getElementById('X-wins').textContent = Xwins;
        gameActive = false;
        resetBoard();
        showPopup("X wins!");
        return;
    }
    else if (cells[0].textContent === 'O' && cells[4].textContent === 'O' && cells[8].textContent === 'O') {
        Owins++;
        document.getElementById('O-wins').textContent = Owins;
        gameActive = false;
        resetBoard();
        showPopup("O wins!");
        return;
    }

    if (cells[2].textContent === 'X' && cells[4].textContent === 'X' && cells[6].textContent === 'X') {
        Xwins++;
        document.getElementById('X-wins').textContent = Xwins;
        gameActive = false;
        resetBoard();
        showPopup("X wins!");
        return;
    }
    else if (cells[2].textContent === 'O' && cells[4].textContent === 'O' && cells[6].textContent === 'O') {
        Owins++;
        document.getElementById('O-wins').textContent = Owins;
        gameActive = false;
        resetBoard();
        showPopup("O wins!");
        return;
    }

    let draw = true;
    for (let i = 0; i < cells.length; i++) {
        if(cells[i].textContent === ''){
            draw = false;
            break;
        }
    }

    if (draw){
        gameActive = false;
        showPopup('draw');
        resetBoard();
        return;
        }
}


function resetBoard() {
    setTimeout(() => {
        cells.forEach(cell => cell.textContent = '');
        gameActive = true;
        currentPlayer = 'X';
    }, 1000);
}

function showPopup(message){
    if(Xwins == true){
        document.getElementById('showPopup').textContent = message;
    }

    setTimeout(() => {
        document.getElementById('showPopup').textContent = '';
    }, 3000);
}
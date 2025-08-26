let player_atual = "X";
const container = document.querySelector(".container");
let divs = null;
let next = null;
let venceu = false;
const botao = document.querySelector(".btn");


function injetarHtml() {
    container.innerHTML = `
    <p class="nextplayer">Player: ${player_atual}</p>
        <div class="content">
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
        </div>`

    next = document.querySelector(".nextplayer");
    divs = document.querySelectorAll(".content > div");
}


function win(msg = 'vencedor') {

    if (msg == 'vencedor') {
        next.textContent = `O player: ${player_atual} venceu`;

        confetti({
        particleCount: 150,
        spread: 150,
        origin: { y: 0.6 }
        });
    } else {
        next.textContent = msg;
    };
    
    venceu = true;
    
    for (let i = 0; i < divs.length; i += 1) {
        if (divs[i].textContent === "") { 
            divs[i].textContent = " ";  
        }
    }

    const reiniciarDiv = document.createElement('div');
    reiniciarDiv.className = 'div_btn';
    reiniciarDiv.innerHTML = '<button class="btn">Reiniciar</button>';
    container.appendChild(reiniciarDiv);
}


function marcarVencedor(i1, i2, i3) {
    divs[i1].classList.add("vencedor");
    divs[i2].classList.add("vencedor");
    divs[i3].classList.add("vencedor");
    win();
}

function marcarVelha() {
    for (let i = 0; i < divs.length; i += 1) {
        divs[i].classList.add("velha");
    }
    win('deu velha');
}


function playerWin() {
    let velha = true;

    function get(i) {
        return divs[i].textContent;
    }

    for (let i = 0; i <= 6; i += 3) {
        const a = get(i), b = get(i + 1), c = get(i + 2);
        if (a && a === b && b === c) {
            marcarVencedor(i, i + 1, i + 2);
            return;
        }
    }

    for (let i = 0; i <= 2; i++) {
        const a = get(i), b = get(i + 3), c = get(i + 6);
        if (a && a === b && b === c) {
            marcarVencedor(i, i + 3, i + 6);
            return;
        }
    }

    const d1 = get(0), d2 = get(4), d3 = get(8);
    if (d1 && d1 === d2 && d2 === d3) {
        marcarVencedor(0, 4, 8);
        return;
    }

    const e1 = get(2), e2 = get(4), e3 = get(6);
    if (e1 && e1 === e2 && e2 === e3) {
        marcarVencedor(2, 4, 6);
        return;
    }

    for (let i = 0; i < divs.length; i += 1) {
        if (divs[i].textContent === "") { 
           velha = false;
        }
    }

    if (velha) {
        marcarVelha();
        return;
    }

    nextPlayer();
}


function nextPlayer() {
    player_atual = player_atual == "X" ? "O" : "X";
    next.textContent = `Player: ${player_atual}`;
}


container.addEventListener('click', function(e) {
    if (venceu) {
        return;
    }

    if (e.target.matches('.content > div') && (e.target.textContent === '')) {
        e.target.textContent = player_atual
        playerWin();
    }
})


document.body.addEventListener('click', function(e) {
  if (e.target.matches('.btn')) {
        venceu = false;
        player_atual = "X";
        injetarHtml();
  }
});


window.addEventListener("DOMContentLoaded", () => {
    injetarHtml();
})

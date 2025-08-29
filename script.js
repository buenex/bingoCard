function generateCartelas() {
    const numCartelas = document.getElementById('numCartelas').value;
    const centralNumber = document.getElementById('centralNumber').checked;
    const cartelasContainer = document.getElementById('cartelasContainer');
    cartelasContainer.innerHTML = '';

    for (let i = 0; i < numCartelas; i++) {
        const cartelaDiv = document.createElement('div');
        cartelaDiv.className = 'cartela col-md-3';
        cartelaDiv.innerHTML = generateCartela(centralNumber);
        cartelasContainer.appendChild(cartelaDiv);
    }
}

function generateCartela(centralNumber) {
    const numbers = generateBingoNumbers();
    let html = '<table class="table table-bordered"><thead><tr><th>B</th><th>I</th><th>N</th><th>G</th><th>O</th></tr></thead><tbody>';

    for (let i = 0; i < 5; i++) {
        html += '<tr>';
        for (let j = 0; j < 5; j++) {
            let number = numbers[j][i];
            if (j === 2 && i === 2 && !centralNumber) {
                number = "F" 
                html += `<td class="marked" onclick="markNumber(this)">${number}</td>`;
            }else{
                html += `<td onclick="markNumber(this)">${number}</td>`;
            }
        }
        html += '</tr>';
    }

    html += '</tbody></table>';
    return html;
}

function generateBingoNumbers() {
    const columns = [];
    for (let i = 0; i < 5; i++) {
        const column = [];
        for (let j = 0; j < 5; j++) {
            let min = 1 + i * 15;
            let max = 15 + i * 15;
            let exists=false
            let tempNumber = 0
            do{
                exists=false
                tempNumber = Math.floor(Math.random() * (max - min + 1)) + min
                column.forEach((n)=>{if(n==tempNumber){exists = true;return;}})
            }while(exists)
            column.push(tempNumber);
        }
        columns.push(column);
    }
    return columns;
}

function markNumber(cell) {
    cell.classList.toggle('marked');
}

function cleanCartelas(){
    if (confirm("Tem certeza que deseja limpar todas as cartelas?")){
        var cells = document.querySelectorAll('td')
        cells.forEach((n)=>{n.classList.remove("marked")})
    }
}
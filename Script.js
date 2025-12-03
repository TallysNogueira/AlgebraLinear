let A = null;
let B = null;
const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 400;
const SCALE = 20;
const ORIGIN_X = CANVAS_WIDTH / 2;
const ORIGIN_Y = CANVAS_HEIGHT / 2;

const ReflexionMatrix2dx = [[1,0],[0,-1]];
const ReflexionMatrix2dy = [[-1,0],[0,1]];
const ReflexionMatrix3dx = [[1,0,0],[0,-1,0],[0,0,-1]];
const ReflexionMatrix3dy = [[-1,0,0],[0,1,0],[0,0,-1]];
const ReflexionMatrix3dz = [[-1,0,0],[0,-1,0],[0,0,1]];

const ProjectionMatrix2dx = [[1,0],[0,0]];
const ProjectionMatrix2dy = [[0,0],[0,1]];
const ProjectionMatrix3dx = [[1,0,0],[0,0,0],[0,0,0]];
const ProjectionMatrix3dy = [[0,0,0],[0,1,0],[0,0,0]];
const ProjectionMatrix3dz = [[0,0,0],[0,0,0],[0,0,1]];

const MatrizQ5 = [[0,0,1,0],[1,0,0,0],[1,1,0,0],[0,1,0,0]]
const MatrizQ6 = [[0,1,1,0],[0,0,1,0],[1,0,0,1],[1,0,0,0]]
const MatrizQ7 = [[0,1,1,1,0],[1,0,0,0,1],[0,0,0,0,1],[0,1,0,0,0],[0,1,1,0,0]]

const MatrizQ8 = 
[
[0,1,1,0,1,1,0,0,0,1],
[0,0,1,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,1],
[0,1,1,0,0,1,1,0,0,1],
[0,0,0,1,0,0,0,0,0,0],
[0,1,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,1,0],
[0,0,0,0,0,1,0,0,0,0],
[0,1,1,0,0,1,0,1,0,1],
[0,0,0,0,0,1,0,0,0,0]
]




function dot(mat, points){
    if(!Array.isArray(mat) || !Array.isArray(points)) return null;
    const mrows = mat.length;
    const mcols = mat[0].length;
    if (!((mrows===2 && mcols===2) || (mrows===3 && mcols===3))) {
        console.error("dot: matriz deve ser 2x2 ou 3x3");
        return null;
    }
    return points.map(p => {
        const pv = (p.length >= mcols) ? p : (p.concat(Array(mcols - p.length).fill(0)));
        const res = [];
        for (let i=0;i<mrows;i++){
            let s = 0;
            for (let j=0;j<mcols;j++){
                s += mat[i][j] * pv[j];
            }
            res.push(s);
        }
        return res;
    });
}

function dotM(mat, points){
    if(!Array.isArray(mat) || !Array.isArray(points)) return null;
    const mrows = mat.length;
    const mcols = mat[0].length;
    if (!((mrows===2 && mcols===2) || (mrows===3 && mcols===3))) {
        console.error("dot: matriz deve ser 2x2 ou 3x3");
        return null;
    }
    return points.map(p => {
        const pv = (p.length >= mcols) ? p : (p.concat(Array(mcols - p.length).fill(0)));
        const res = [];
        for (let i=0;i<mrows;i++){
            let s = 0;
            for (let j=0;j<mcols;j++){
                s += mat[i][j] * pv[j];
            }
            res.push(s);
        }
        return res;
    });
}

function Reflexion2dx(M){ return dotM(ReflexionMatrix2dx, M); }
function Reflexion2dy(M){ return dotM(ReflexionMatrix2dy, M); }
function Reflexion3dx(M){ return dotM(ReflexionMatrix3dx, M); }
function Reflexion3dy(M){ return dotM(ReflexionMatrix3dy, M); }
function Reflexion3dz(M){ return dotM(ReflexionMatrix3dz, M); }

function Projection2dx(M){ return dotM(ProjectionMatrix2dx, M); }
function Projection2dy(M){ return dotM(ProjectionMatrix2dy, M); }
function Projection3dx(M){ return dotM(ProjectionMatrix3dx, M); }
function Projection3dy(M){ return dotM(ProjectionMatrix3dy, M); }
function Projection3dz(M){ return dotM(ProjectionMatrix3dz, M); }


function criarMatrizA(){
    const linhas = Number(document.getElementById("linhasA").value);
    const colunas = Number(document.getElementById("colunasA").value);
    if (!Number.isFinite(linhas) || !Number.isFinite(colunas) || linhas <= 0 || colunas <= 0) {
        alert("Dimensões inválidas para A.");
        return;
    }
    A = Array.from({length: linhas}, () => Array(colunas).fill(0));
    let html = `<h3>Preencher A</h3>`;
    for (let i = 0; i < linhas; i++) {
        for (let j = 0; j < colunas; j++) {
            html += `<label>A[${i+1},${j+1}]</label><input id="A-${i}-${j}" type="number" value="0">`;
        }
        html += "<br>";
    }
    html += `<button id="btnPreencherA" onclick="preencherMatriz('A')">Preencher A</button>`;
    document.getElementById("matrizA-container").innerHTML = html;

    document.getElementById("btnA").disabled = true;
    limparCanvas(); 
}

function criarMatrizB(){
    if (!A) { alert("Crie e preencha a Matriz A primeiro."); return; }
    const linhas = Number(document.getElementById("linhasB").value);
    const colunas = Number(document.getElementById("colunasB").value);
    if (!Number.isFinite(linhas) || !Number.isFinite(colunas) || linhas <= 0 || colunas <= 0) {
        alert("Dimensões inválidas para B.");
        return;
    }
    B = Array.from({length: linhas}, () => Array(colunas).fill(0));
    let html = `<h3>Preencher B</h3>`;
    for (let i = 0; i < linhas; i++) {
        for (let j = 0; j < colunas; j++) {
            html += `<label>B[${i+1},${j+1}]</label><input id="B-${i}-${j}" type="number" value="0">`;
        }
        html += "<br>";
    }
    html += `<button id="btnPreencherB" onclick="preencherMatriz('B')">Preencher B</button>`;
    document.getElementById("matrizB-container").innerHTML = html;

    document.getElementById("btnB").disabled = true;
    limparCanvas(); 
}

function preencherMatriz(tipo){
    const M = (tipo === 'A') ? A : B;
    if (!M) { alert(`Matriz ${tipo} não existe.`); return; }
    for (let i = 0; i < M.length; i++) {
        for (let j = 0; j < M[0].length; j++) {
            const el = document.getElementById(`${tipo}-${i}-${j}`);
            if (!el) { alert("Elemento de input não encontrado: " + `${tipo}-${i}-${j}`); return; }
            M[i][j] = Number(el.value);
        }
    }

    document.getElementById("matrizA-container").innerHTML = (tipo === 'A') ? "" : document.getElementById("matrizA-container").innerHTML;
    document.getElementById("matrizB-container").innerHTML = (tipo === 'B') ? "" : document.getElementById("matrizB-container").innerHTML;

    mostrarMatriz(M, tipo, `${tipo === 'A' ? 'matrizA-container' : 'matrizB-container'}`);

    const btnPreencher = document.getElementById(`btnPreencher${tipo}`);
    if (btnPreencher) btnPreencher.disabled = true;

    if (tipo === 'A') {
        document.getElementById("btnB").disabled = false;
    }
}

function mostrarMatriz(matriz, nome, containerId){
    let html = `<h4>Matriz ${nome}:</h4><table>`;
    for (let i=0;i<matriz.length;i++){
        html += "<tr>";
        for (let j=0;j<matriz[0].length;j++){
            const v = (typeof matriz[i][j] === "number") ? Number(matriz[i][j]).toFixed(2) : matriz[i][j];
            html += `<td>${v}</td>`;
        }
        html += "</tr>";
    }
    html += "</table>";
    const c = document.getElementById(containerId);
    c.innerHTML += html;
}

function resetar(){
    A = null; B = null;
    document.getElementById("matrizA-container").innerHTML = "";
    document.getElementById("matrizB-container").innerHTML = "";
    document.getElementById("resultado-container").innerHTML = "";
    document.getElementById("operacoes-container").innerHTML = "";
    document.getElementById("parametros-container").innerHTML = "";
    document.getElementById("btnA").disabled = false;
    document.getElementById("btnB").disabled = true;
    limparCanvas();
}

function mostrarCategoria(cat){
    const ops = document.getElementById("operacoes-container");
    const params = document.getElementById("parametros-container");
    const questoes = document.getElementById("questoes-container")
    ops.innerHTML = ""; params.innerHTML = "";
    document.getElementById("resultado-container").innerHTML = ""; 
    limparCanvas(); 

    if (cat === 1) {
        ops.innerHTML = `
            <h3>Operações Básicas</h3>
            <button onclick="sum()">A + B</button>
            <button onclick="dot()">A × B</button>
            <button onclick="transposeA()">Transposta A</button>
            <button onclick="hadamard()">A ⊙ B (Hadamard)</button>

        `;
    } else if (cat === 2) {
        ops.innerHTML = `
            <h3>Escalonamento / Solve</h3>
            <button onclick="gauss()">Gauss (A)</button>
            <button onclick="gaussJordan()">Gauss-Jordan (A)</button>
            <button onclick="solve()">Solve (Ax=b)</button>
        `;
    } else if (cat === 3) {
        params.innerHTML = `
            <div class="param-container">
                Matriz de Pontos (2 ou 3 colunas): 
                <select id="selectMatriz">
                    <option value="A">A</option>
                    <option value="B">B</option>
                </select>
            </div>
            <div class="param-container">dx: <input id="dx" type="number" value="0"> dy: <input id="dy" type="number" value="0"> dz: <input id="dz" type="number" value="0"></div>
            <div class="param-container">Ângulo (graus): <input id="angle" type="number" value="0"></div>
            <div class="param-container">kx: <input id="kx" type="number" value="0"> ky: <input id="ky" type="number" value="0"></div>
            <div class="param-container">Eixo/Plano (ex: x, y, z, xy, xz, yz): <input id="axis" type="text" value="x"></div>
        `;
        ops.innerHTML = `
            <h3>Transformações Geométricas</h3>
            <button onclick="aplicarTranslate2D()">Translate 2D</button>
            <button onclick="aplicarTranslate3D()">Translate 3D</button>
            <button onclick="aplicarRotation2D()">Rotate 2D</button>
            <button onclick="aplicarRotation3DX()">Rotate 3D X</button>
            <button onclick="aplicarRotation3DY()">Rotate 3D Y</button>
            <button onclick="aplicarRotation3DZ()">Rotate 3D Z</button>
            <button onclick="aplicarReflection()">Reflexão 2D/3D</button>
            <button onclick="aplicarProjection()">Projeção 2D/3D</button>
            <button onclick="aplicarShearing()">Cisalhamento 2D</button>
        `;
    }
    else if(cat == 4){
        questoes.innerHTML = `
            <h3>Questões do PageRank</h3>
            <button onclick="pageRank(MatrizQ5)">Questão 5</button>
            <button onclick="pageRank(MatrizQ6)">Questão 6</button>
            <button onclick="pageRank(MatrizQ7)">Questão 7</button>
            <button onclick="pageRank(MatrizQ8)">Questão 8</button>

        `  
    }
    
}

function mostrarResultadoTitulo(titulo, M){
    if (!Array.isArray(M) || M.length === 0) { document.getElementById("resultado-container").innerHTML = `<p>${titulo}: resultado vazio</p>`; return; }
    let html = `<h3>${titulo}</h3><table>`;
    for (let i=0;i<M.length;i++){
        html += "<tr>";
        for (let j=0;j<M[0].length;j++){
            const v = (typeof M[i][j] === "number") ? Number(M[i][j]).toFixed(4) : M[i][j];
            html += `<td>${v}</td>`;
        }
        html += "</tr>";
    }
    html += "</table>";
    document.getElementById("resultado-container").innerHTML = html;
}

function getSelectedMatrix(){
    const sel = document.getElementById("selectMatriz");
    if (!sel) return A;
    const val = sel.value;
    return (val === "A") ? A : B;
}

function transposeA(){
    if(!A){ alert("A não definida"); return; }
    const T = A[0].map((_,c)=>A.map(r=>r[c]));
    mostrarResultadoTitulo("Transposta A", T);
    limparCanvas();
}
function sum(){
    if(!A || !B){ alert("Crie e preencha A e B para operar"); return; }
    if(A.length!==B.length || A[0].length!==B[0].length){ alert("Dimensões incompatíveis"); return; }
    const S = A.map((row,i)=>row.map((v,j)=>v + B[i][j]));
    mostrarResultadoTitulo("A + B", S);
    limparCanvas();
}
function hadamard(){
    if(!A || !B){ alert("Crie e preencha A e B para operar"); return; }
    if(A.length!==B.length || A[0].length!==B[0].length){ alert("Dimensões incompatíveis"); return; }
    const H = A.map((row,i)=>row.map((v,j)=>v * B[i][j]));
    mostrarResultadoTitulo("A ⊙ B", H);
    limparCanvas();
}

function dot(){
    if(!A || !B){ alert("Crie e preencha A e B para operar"); return; }
    if(A[0].length !== B.length){ alert("Dimensões incompatíveis para produto matricial"); return; }
    const R = Array.from({length: A.length}, () => Array(B[0].length).fill(0));
    for (let i=0;i<A.length;i++){
        for (let j=0;j<B[0].length;j++){
            for (let k=0;k<B.length;k++){
                R[i][j] += A[i][k] * B[k][j];
            }
        }
    }
    mostrarResultadoTitulo("A × B", R);
    limparCanvas();
}

function gauss(){
    if(!A){ alert("A não definida"); return; }
    let M = A.map(r=>[...r]);
    const rows = M.length, cols = M[0].length;
    for (let k=0;k<Math.min(rows,cols);k++){
        if (M[k][k] === 0){
            for (let i=k+1;i<rows;i++){
                if (M[i][k] !== 0){ [M[k], M[i]] = [M[i], M[k]]; break; }
            }
        }
        if (M[k][k] === 0) continue;
        for (let i=k+1;i<rows;i++){
            const f = M[i][k] / M[k][k];
            for (let j=k;j<cols;j++) M[i][j] -= f * M[k][j];
        }
    }
    mostrarResultadoTitulo("Gauss (A escalonada)", M);
    limparCanvas();
}

function gaussJordan(){
    if(!A){ alert("A não definida"); return; }
    let M = A.map(r=>[...r]);
    const rows = M.length, cols = M[0].length;
    for (let k=0;k<Math.min(rows,cols);k++){
        if (M[k][k] === 0){
            for (let i=k+1;i<rows;i++){
                if (M[i][k] !== 0){ [M[k], M[i]] = [M[i], M[k]]; break; }
            }
        }
        if (M[k][k] === 0) continue;
        const div = M[k][k];
        for (let j=0;j<cols;j++) M[k][j] /= div;
        for (let i=0;i<rows;i++){
            if (i === k) continue;
            const f = M[i][k];
            for (let j=0;j<cols;j++) M[i][j] -= f * M[k][j];
        }
    }
    mostrarResultadoTitulo("Gauss-Jordan (A escada reduzida)", M);
    limparCanvas();
}

function solve(){
    if(!A || !B){ alert("A e B necessárias (B deve ser vetor coluna)"); return; }
    if (B[0].length !== 1 || A.length !== B.length){ alert("B deve ser vetor coluna compatível com A"); return; }
    let M = A.map((r,i)=>[...r, B[i][0]]);
    let n = A.length;
    for (let k=0;k<n;k++){
        if (M[k][k] === 0){
            for (let i=k+1;i<n;i++) if (M[i][k] !== 0) [M[k], M[i]] = [M[i], M[k]];
        }
        for (let i=k+1;i<n;i++){
            const f = M[i][k] / M[k][k];
            for (let j=k;j<=n;j++) M[i][j] -= f * M[k][j];
        }
    }
    let x = Array(n).fill(0);
    for (let i=n-1;i>=0;i--){
        x[i] = M[i][n] / M[i][i];
        for (let j=i-1;j>=0;j--) M[j][n] -= M[j][i] * x[i];
    }
    mostrarResultadoTitulo("Solução Ax=b", x.map(v=>[v]));
    limparCanvas();
}

function translate2D(M, dx, dy){
    return M.map(r => [r[0] + dx, r[1] + dy]);
}
function translate3D(M, dx, dy, dz){
    return M.map(r => [r[0] + dx, r[1] + dy, r[2] + dz]);
}
function rotation2D(M, angle){
    const rad = angle * Math.PI/180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    return M.map(r => [r[0]*cos - r[1]*sin, r[0]*sin + r[1]*cos]);
}
function rotation3DX(M, angle){
    const rad = angle * Math.PI/180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    return M.map(r => [r[0], r[1]*cos - r[2]*sin, r[1]*sin + r[2]*cos]);
}
function rotation3DY(M, angle){
    const rad = angle * Math.PI/180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    return M.map(r => [r[0]*cos + r[2]*sin, r[1], -r[0]*sin + r[2]*cos]);
}
function rotation3DZ(M, angle){
    const rad = angle * Math.PI/180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    return M.map(r => [r[0]*cos - r[1]*sin, r[0]*sin + r[1]*cos, r[2]]);
}

function shearing(M, kx, ky){ return M.map(r => [r[0] + kx * r[1], r[1] + ky * r[0]]); }

function aplicarTranslate2D(){
    const M = getSelectedMatrix(); if(!M || M[0].length < 2) { alert("Matriz inválida: deve ter pelo menos 2 colunas para 2D"); return; }
    const dx = Number(document.getElementById("dx").value);
    const dy = Number(document.getElementById("dy").value);
    const R = translate2D(M, dx, dy);
    mostrarResultadoTitulo("Translate 2D", R);
    desenharTransformacao(M, R, "Translate", 2); 
}
function aplicarTranslate3D(){
    const M = getSelectedMatrix(); if(!M || M[0].length < 3) { alert("Matriz inválida: deve ter 3 colunas para 3D"); return; }
    const dx = Number(document.getElementById("dx").value);
    const dy = Number(document.getElementById("dy").value);
    const dz = Number(document.getElementById("dz").value);
    const R = translate3D(M, dx, dy, dz);
    mostrarResultadoTitulo("Translate 3D", R);
    desenharTransformacao(M, R, "Translate", 3); 
}
function aplicarRotation2D(){
    const M = getSelectedMatrix(); if(!M || M[0].length < 2) { alert("Matriz inválida: deve ter pelo menos 2 colunas para 2D"); return; }
    const angle = Number(document.getElementById("angle").value);
    const R = rotation2D(M, angle);
    mostrarResultadoTitulo("Rotate 2D", R);
    desenharTransformacao(M, R, "Rotation", 2); 
}
function aplicarRotation3DX(){
    const M = getSelectedMatrix(); if(!M || M[0].length < 3){ alert("Matriz inválida: deve ter 3 colunas para 3D"); return;}
    const angle = Number(document.getElementById("angle").value);
    const R = rotation3DX(M, angle);
    mostrarResultadoTitulo("Rotate 3D X", R);
    desenharTransformacao(M, R, "Rotation X", 3); 
}
function aplicarRotation3DY(){
    const M = getSelectedMatrix(); if(!M || M[0].length < 3){ alert("Matriz inválida: deve ter 3 colunas para 3D"); return;}
    const angle = Number(document.getElementById("angle").value);
    const R = rotation3DY(M, angle);
    mostrarResultadoTitulo("Rotate 3D Y", R);
    desenharTransformacao(M, R, "Rotation Y", 3); 
}
function aplicarRotation3DZ(){
    const M = getSelectedMatrix(); if(!M || M[0].length < 3){ alert("Matriz inválida: deve ter 3 colunas para 3D"); return;}
    const angle = Number(document.getElementById("angle").value);
    const R = rotation3DZ(M, angle);
    mostrarResultadoTitulo("Rotate 3D Z", R);
    desenharTransformacao(M, R, "Rotation Z", 3); 
}
function aplicarReflection(){
    const M = getSelectedMatrix(); if(!M){ alert("Matriz inválida"); return; }
    const ax = document.getElementById("axis").value.toLowerCase();
    let R = null;
    let dim = M[0].length;
    let titulo = "Reflexão ";

    if (dim === 2) {
        if (ax === "x") { R = Reflexion2dx(M); titulo += "2D (Eixo X)"; }
        else if (ax === "y") { R = Reflexion2dy(M); titulo += "2D (Eixo Y)"; }
        else { alert("Eixo inválido para Reflexão 2D. Use 'x' ou 'y'."); return; }
        desenharTransformacao(M, R, "Reflection", 2);
    } else if (dim === 3) {
        if (ax === "xy") { R = Reflexion3dx(M) ; titulo += "3D (Plano XY)"; }
        else if (ax === "xz") { R = Reflexion3dy(M) ; titulo += "3D (Plano XZ)"; }
        else if (ax === "yz") { R = Reflexion3dz(M) ; titulo += "3D (Plano YZ)"; }
        else { alert("Plano inválido para Reflexão 3D. Use 'xy', 'xz' ou 'yz'."); return; }
        desenharTransformacao(M, R, "Reflection", 3);
    } else { alert("Dimensão inválida para reflexão. Use 2 ou 3 colunas."); return; }
    mostrarResultadoTitulo(titulo, R);
}
function aplicarProjection(){
    const M = getSelectedMatrix(); if(!M){ alert("Matriz inválida"); return; }
    const ax = document.getElementById("axis").value.toLowerCase();
    let P = null;
    let dim = M[0].length;
    let titulo = "Projeção ";

    if (dim === 2) {
        if (ax === "x") { P = Projection2dx(M); titulo += "2D (Eixo X)"; }
        else if (ax === "y") { P = Projection2dy(M); titulo += "2D (Eixo Y)"; }
        else { alert("Eixo inválido para Projeção 2D. Use 'x' ou 'y'."); return; }
        desenharTransformacao(M, P, "Projection", 2);
    } else if (dim === 3) {
        if (ax === "xy") { P = Projection3dx(M); titulo += "3D (Plano XY)"; }
        else if (ax === "xz") { P = Projection3dy(M); titulo += "3D (Plano XZ)"; }
        else if (ax === "yz") { P = Projection3dz(M); titulo += "3D (Plano YZ)"; }
        else { alert("Plano inválido para Projeção 3D. Use 'xy', 'xz' ou 'yz'."); return; }
        desenharTransformacao(M, P, "Projection", 3);
    } else { alert("Dimensão inválida para Projeção. Use 2 ou 3 colunas."); return; }
    mostrarResultadoTitulo(titulo, P);
}
function aplicarShearing(){
    const M = getSelectedMatrix(); if(!M || M[0].length < 2) { alert("Matriz inválida para cisalhamento 2D"); return; }
    const kx = Number(document.getElementById("kx").value);
    const ky = Number(document.getElementById("ky").value);
    const R = shearing(M, kx, ky);
    mostrarResultadoTitulo("Shearing (Cisalhamento) 2D", R);
    desenharTransformacao(M, R, "Shearing", 2);
}

function limparCanvas() {
    const canvas = document.getElementById("transformacaoCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    ctx.beginPath();
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 1;


    ctx.moveTo(0, ORIGIN_Y);
    ctx.lineTo(CANVAS_WIDTH, ORIGIN_Y);

    ctx.moveTo(ORIGIN_X, 0);
    ctx.lineTo(ORIGIN_X, CANVAS_HEIGHT);
    ctx.stroke();

    ctx.strokeStyle = '#eee';
    for (let i = -CANVAS_WIDTH/2; i < CANVAS_WIDTH/2; i += SCALE) {
        ctx.moveTo(ORIGIN_X + i, ORIGIN_Y - 5);
        ctx.lineTo(ORIGIN_X + i, ORIGIN_Y + 5);
    }
    for (let i = -CANVAS_HEIGHT/2; i < CANVAS_HEIGHT/2; i += SCALE) {
        ctx.moveTo(ORIGIN_X - 5, ORIGIN_Y + i);
        ctx.lineTo(ORIGIN_X + 5, ORIGIN_Y + i);
    }
    ctx.stroke();

    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(ORIGIN_X, ORIGIN_Y, 2, 0, Math.PI * 2);
    ctx.fill();
}

function toCanvasCoords(x, y, z = 0) {
    const isoX = x - z * 0.5; 
    const isoY = y + z * 0.5; 

    return {
        cx: ORIGIN_X + isoX * SCALE,
        cy: ORIGIN_Y - isoY * SCALE 
    };
}

function desenharPonto(ctx, x, y, z, color, radius, label = '') {
    const { cx, cy } = toCanvasCoords(x, y, z);

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '10px Arial';
    ctx.fillText(label, cx + 5, cy - 5);
}

function desenharLinha(ctx, x1, y1, z1, x2, y2, z2, color, thickness, dashed = false) {
    const p1 = toCanvasCoords(x1, y1, z1);
    const p2 = toCanvasCoords(x2, y2, z2);

    ctx.strokeStyle = color;
    ctx.lineWidth = thickness;
    ctx.beginPath();
    if (dashed) {
        ctx.setLineDash([5, 5]);
    } else {
        ctx.setLineDash([]);
    }
    ctx.moveTo(p1.cx, p1.cy);
    ctx.lineTo(p2.cx, p2.cy);
    ctx.stroke();
    ctx.setLineDash([]);
}

function desenharTransformacao(matrizOriginal, matrizResultado, tipo, dimensions) {
    limparCanvas();
    const canvas = document.getElementById("transformacaoCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const maxPontos = Math.min(matrizOriginal.length, 10);

    for (let i = 0; i < maxPontos; i++) {
        const x_orig = matrizOriginal[i][0];
        const y_orig = matrizOriginal[i][1];
        const z_orig = (dimensions === 3 && matrizOriginal[i].length > 2) ? matrizOriginal[i][2] : 0;

        desenharLinha(ctx, 0, 0, 0, x_orig, y_orig, z_orig, 'blue', 1, true);

        desenharPonto(ctx, x_orig, y_orig, z_orig, 'blue', 4, `P${i+1} (Original)`);
    }

    for (let i = 0; i < maxPontos; i++) {
        const x_trans = matrizResultado[i][0];
        const y_trans = matrizResultado[i][1];
        const z_trans = (dimensions === 3 && matrizResultado[i].length > 2) ? matrizResultado[i][2] : 0;

        desenharLinha(ctx, 0, 0, 0, x_trans, y_trans, z_trans, 'red', 2); 
        
        desenharPonto(ctx, x_trans, y_trans, z_trans, 'red', 5, `P'${i+1} (${tipo})`);
    }

    if (matrizOriginal.length > 1) {
        ctx.beginPath();
        ctx.strokeStyle = 'blue';
        ctx.setLineDash([3, 3]);
        
        let p_orig_first = toCanvasCoords(matrizOriginal[0][0], matrizOriginal[0][1], (dimensions === 3 && matrizOriginal[0].length > 2) ? matrizOriginal[0][2] : 0);
        ctx.moveTo(p_orig_first.cx, p_orig_first.cy);
        for (let i = 1; i < maxPontos; i++) {
            let p_orig = toCanvasCoords(matrizOriginal[i][0], matrizOriginal[i][1], (dimensions === 3 && matrizOriginal[i].length > 2) ? matrizOriginal[i][2] : 0);
            ctx.lineTo(p_orig.cx, p_orig.cy);
        }
        ctx.lineTo(p_orig_first.cx, p_orig_first.cy); 
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.strokeStyle = 'red';
        ctx.lineWidth = 1;
        
        let p_trans_first = toCanvasCoords(matrizResultado[0][0], matrizResultado[0][1], (dimensions === 3 && matrizResultado[0].length > 2) ? matrizResultado[0][2] : 0);
        ctx.moveTo(p_trans_first.cx, p_trans_first.cy);
        for (let i = 1; i < maxPontos; i++) {
            let p_trans = toCanvasCoords(matrizResultado[i][0], matrizResultado[i][1], (dimensions === 3 && matrizResultado[i].length > 2) ? matrizResultado[i][2] : 0);
            ctx.lineTo(p_trans.cx, p_trans.cy);
        }
        ctx.lineTo(p_trans_first.cx, p_trans_first.cy);
        ctx.stroke();
    }
}
window.onload = limparCanvas;

function pageRank(A) {
    if (!A) { 
        alert("Crie e preencha a Matriz A primeiro."); 
        return; 
    }

    let tol = 0.0001;  //Critério de parada       
    let maxIter = 1000; //Quantidade de iterações 

    //Criação do vetor autoridade inicial
    let a0 = Array(A.length).fill(0);
    for (let j = 0; j < A.length; j++) {
        for (let i = 0; i < A.length; i++) {
            a0[j] += A[i][j];
        }
    }

    //Função para normalizar os vetores
    function norma(v) {
        return Math.sqrt(v.reduce((acc, val) => acc + val * val, 0));
    }

    //Função para multiplicar a matriz de autoridade pela matriz de adjacência
    function multMatVet(mat, vet) {
        let res = Array(mat.length).fill(0);
        for (let i = 0; i < mat.length; i++) {
            for (let j = 0; j < mat[0].length; j++) {
                res[i] += mat[i][j] * vet[j];
            }
        }
        return res;
    }

    //Função para multiplicar a transposta da matriz de adjacência pelo vetor de centro
    function multMatTranspVet(mat, vet) {
        let res = Array(mat.length).fill(0);
        for (let i = 0; i < mat.length; i++) {
            for (let j = 0; j < mat.length; j++) {
                res[i] += mat[j][i] * vet[j];
            }
        }
        return res;
    }

    let iter = 0;

    //Loop para fazer as iterações e achar o rank de cada página
    for (iter = 1; iter <= maxIter; iter++) {
        let u = multMatVet(A, a0);
        let hn = u.map(x => x / norma(u));

        let v = multMatTranspVet(A, hn);
        let an = v.map(x => x / norma(v));

        //Se a diferença entre o vetor atual e o anterior for menor ou igual a tolerância o loop para
        let erro = norma(an.map((val, i) => val - a0[i]));
        if (erro <= tol) {
            a0 = an;
            break;
        }
        //Se não for o caso atualiza o vetor de autoridade
        a0 = an;
    }

    //Colocar o rank das páginas em ordem decrescente 
    let ranking = a0
        .map((v, i) => ({ page: i + 1, valor: v }))
        .sort((a, b) => b.valor - a.valor);

    //Imprimir o nº de iterações e o rank das páginas
    mostrarResultadoTitulo(
        `PageRank (Convergiu em ${iter} iterações)`,
        ranking.map(item => [`Página ${item.page}`, item.valor.toFixed(6)])
    );
}

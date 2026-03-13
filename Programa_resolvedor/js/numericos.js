// ==================== MÉTODOS NUMÉRICOS ====================

// ==================== BISECCIÓN ====================
function calculateBiseccion() {
    const funcion = document.getElementById('bisec-funcion').value;
    const a = parseFloat(document.getElementById('bisec-a').value);
    const b = parseFloat(document.getElementById('bisec-b').value);
    const tol = parseFloat(document.getElementById('bisec-tol').value);
    const maxIter = parseInt(document.getElementById('bisec-iter').value);
    const resultDiv = document.getElementById('biseccion-result');
    
    try {
        const result = metodoBiseccion(funcion, a, b, tol, maxIter);
        mostrarResultadoBiseccion(result, funcion, a, b, resultDiv);
    } catch (error) {
        showError(resultDiv, error.message);
    }
}

function metodoBiseccion(funcion, a, b, tol, maxIter) {
    const fa = evaluarFuncion(funcion, a);
    const fb = evaluarFuncion(funcion, b);
    
    if (fa * fb > 0) {
        throw new Error('La función debe tener signos opuestos en los extremos');
    }
    
    const iterations = [];
    let raiz = a;
    
    for (let i = 0; i < maxIter; i++) {
        const c = (a + b) / 2;
        const fc = evaluarFuncion(funcion, c);
        
        iterations.push({
            iter: i + 1,
            a: a,
            b: b,
            c: c,
            fc: fc,
            error: Math.abs(b - a) / 2
        });
        
        if (Math.abs(fc) < 1e-10 || Math.abs(b - a) / 2 < tol) {
            raiz = c;
            break;
        }
        
        if (fa * fc < 0) {
            b = c;
            fb = fc;
        } else {
            a = c;
            fa = fc;
        }
        
        raiz = c;
    }
    
    return { raiz, iterations, converged: Math.abs(iterations[iterations.length - 1].error) < tol };
}

function mostrarResultadoBiseccion(result, funcion, a, b, resultDiv) {
    let html = '<h3>✓ Resultado - Método de Bisección</h3>';
    html += `<div class="result-item" style="background: #fff3cd; border-left-color: #ffc107;">
                <strong>Raíz encontrada: x =</strong> <span style="color: #ff6b6b; font-size: 1.2em;">${result.raiz.toFixed(6)}</span><br>
                <strong>f(x) =</strong> <span>${evaluarFuncion(funcion, result.raiz).toFixed(8)}</span>
            </div>`;
    
    html += '<div class="steps" style="margin-top: 20px;">';
    html += '<h4>📋 FÓRMULA DEL MÉTODO DE BISECCIÓN:</h4>';
    html += '<div style="background: #e8f4f8; padding: 15px; border-radius: 5px; margin: 10px 0; border-left: 4px solid #0066cc;">';
    html += '<p style="font-family: monospace;"><strong>c = (a + b) / 2</strong></p>';
    html += '<p>Divide el intervalo a la mitad y elige el subintervalo que contiene la raíz</p>';
    html += '</div>';
    
    html += '<h4 style="margin-top: 20px;">📊 ITERACIONES:</h4>';
    html += '<div style="overflow-x: auto;">';
    html += '<table style="width: 100%; border-collapse: collapse; font-size: 0.85em;">';
    html += '<tr style="background: #f8f9fa;">';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">Iter</th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">a</th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">b</th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">c</th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">f(c)</th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">Error</th>';
    html += '</tr>';
    
    for (let it of result.iterations.slice(0, 15)) {
        html += '<tr>';
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.iter}</td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.a.toFixed(6)}</td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.b.toFixed(6)}</td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;"><strong>${it.c.toFixed(6)}</strong></td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.fc.toFixed(8)}</td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.error.toFixed(8)}</td>`;
        html += '</tr>';
    }
    
    if (result.iterations.length > 15) {
        html += `<tr><td colspan="6" style="padding: 8px; text-align: center; color: #666;">... ${result.iterations.length - 15} iteraciones más</td></tr>`;
    }
    
    html += '</table></div>';
    html += '</div>';
    
    resultDiv.innerHTML = html;
    resultDiv.classList.add('show');
}

// ==================== FALSA POSICIÓN ====================
function calculateFalsaPosicion() {
    const funcion = document.getElementById('falsa-funcion').value;
    const a = parseFloat(document.getElementById('falsa-a').value);
    const b = parseFloat(document.getElementById('falsa-b').value);
    const tol = parseFloat(document.getElementById('falsa-tol').value);
    const maxIter = parseInt(document.getElementById('falsa-iter').value);
    const resultDiv = document.getElementById('falsapos-result');
    
    try {
        const result = metodoFalsaPosicion(funcion, a, b, tol, maxIter);
        mostrarResultadoFalsaPosicion(result, funcion, resultDiv);
    } catch (error) {
        showError(resultDiv, error.message);
    }
}

function metodoFalsaPosicion(funcion, a, b, tol, maxIter) {
    const fa = evaluarFuncion(funcion, a);
    const fb = evaluarFuncion(funcion, b);
    
    if (fa * fb > 0) {
        throw new Error('La función debe tener signos opuestos en los extremos');
    }
    
    const iterations = [];
    let raiz = a;
    
    for (let i = 0; i < maxIter; i++) {
        const c = (a * fb - b * fa) / (fb - fa);
        const fc = evaluarFuncion(funcion, c);
        
        iterations.push({
            iter: i + 1,
            a: a,
            b: b,
            c: c,
            fc: fc,
            error: Math.abs(c - raiz)
        });
        
        if (Math.abs(fc) < 1e-10 || Math.abs(c - raiz) < tol) {
            raiz = c;
            break;
        }
        
        if (fa * fc < 0) {
            b = c;
            fb = fc;
        } else {
            a = c;
            fa = fc;
        }
        
        raiz = c;
    }
    
    return { raiz, iterations };
}

function mostrarResultadoFalsaPosicion(result, funcion, resultDiv) {
    let html = '<h3>✓ Resultado - Método de Falsa Posición</h3>';
    html += `<div class="result-item" style="background: #fff3cd; border-left-color: #ffc107;">
                <strong>Raíz encontrada: x =</strong> <span style="color: #ff6b6b; font-size: 1.2em;">${result.raiz.toFixed(6)}</span><br>
                <strong>f(x) =</strong> <span>${evaluarFuncion(funcion, result.raiz).toFixed(8)}</span>
            </div>`;
    
    html += '<div class="steps" style="margin-top: 20px;">';
    html += '<h4>📋 FÓRMULA DE FALSA POSICIÓN:</h4>';
    html += '<div style="background: #e8f4f8; padding: 15px; border-radius: 5px; margin: 10px 0; border-left: 4px solid #0066cc;">';
    html += '<p style="font-family: monospace;"><strong>c = (a·f(b) - b·f(a)) / (f(b) - f(a))</strong></p>';
    html += '<p>Usa interpolación lineal entre los puntos (a,f(a)) y (b,f(b))</p>';
    html += '</div>';
    
    html += '<h4 style="margin-top: 20px;">📊 ITERACIONES:</h4>';
    html += '<div style="overflow-x: auto;">';
    html += '<table style="width: 100%; border-collapse: collapse; font-size: 0.85em;">';
    html += '<tr style="background: #f8f9fa;">';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">Iter</th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">c</th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">f(c)</th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">Error</th>';
    html += '</tr>';
    
    for (let it of result.iterations.slice(0, 15)) {
        html += '<tr>';
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.iter}</td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;"><strong>${it.c.toFixed(6)}</strong></td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.fc.toFixed(8)}</td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.error.toFixed(8)}</td>`;
        html += '</tr>';
    }
    
    html += '</table></div>';
    html += '</div>';
    
    resultDiv.innerHTML = html;
    resultDiv.classList.add('show');
}

// ==================== NEWTON-RAPHSON ====================
function calculateNewtonRaphson() {
    const funcion = document.getElementById('nraf-funcion').value;
    const derivada = document.getElementById('nraf-derivada').value;
    const x0 = parseFloat(document.getElementById('nraf-x0').value);
    const tol = parseFloat(document.getElementById('nraf-tol').value);
    const maxIter = parseInt(document.getElementById('nraf-iter').value);
    const resultDiv = document.getElementById('newton-raf-result');
    
    try {
        const result = metodoNewtonRaphson(funcion, derivada, x0, tol, maxIter);
        mostrarResultadoNewtonRaphson(result, funcion, derivada, resultDiv);
    } catch (error) {
        showError(resultDiv, error.message);
    }
}

function metodoNewtonRaphson(funcion, derivada, x0, tol, maxIter) {
    const iterations = [];
    let x = x0;
    
    for (let i = 0; i < maxIter; i++) {
        const fx = evaluarFuncion(funcion, x);
        const fpx = evaluarFuncion(derivada, x);
        
        if (Math.abs(fpx) < 1e-10) {
            throw new Error('La derivada es muy pequeña (cercana a cero)');
        }
        
        const xNext = x - fx / fpx;
        const error = Math.abs(xNext - x);
        
        iterations.push({
            iter: i + 1,
            x: x,
            fx: fx,
            fpx: fpx,
            xNext: xNext,
            error: error
        });
        
        if (error < tol) {
            x = xNext;
            break;
        }
        
        x = xNext;
    }
    
    return { raiz: x, iterations };
}

function mostrarResultadoNewtonRaphson(result, funcion, derivada, resultDiv) {
    let html = '<h3>✓ Resultado - Método de Newton-Raphson</h3>';
    html += `<div class="result-item" style="background: #fff3cd; border-left-color: #ffc107;">
                <strong>Raíz encontrada: x =</strong> <span style="color: #ff6b6b; font-size: 1.2em;">${result.raiz.toFixed(6)}</span><br>
                <strong>f(x) =</strong> <span>${evaluarFuncion(funcion, result.raiz).toFixed(8)}</span>
            </div>`;
    
    html += '<div class="steps" style="margin-top: 20px;">';
    html += '<h4>📋 FÓRMULA DE NEWTON-RAPHSON:</h4>';
    html += '<div style="background: #e8f4f8; padding: 15px; border-radius: 5px; margin: 10px 0; border-left: 4px solid #0066cc;">';
    html += '<p style="font-family: monospace;"><strong>x<sub>n+1</sub> = x<sub>n</sub> - f(x<sub>n</sub>) / f\'(x<sub>n</sub>)</strong></p>';
    html += '<p>Usa la recta tangente para encontrar la siguiente aproximación</p>';
    html += '</div>';
    
    html += '<h4 style="margin-top: 20px;">📊 ITERACIONES:</h4>';
    html += '<div style="overflow-x: auto;">';
    html += '<table style="width: 100%; border-collapse: collapse; font-size: 0.85em;">';
    html += '<tr style="background: #f8f9fa;">';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">Iter</th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">x<sub>n</sub></th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">f(x<sub>n</sub>)</th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">f\'(x<sub>n</sub>)</th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">x<sub>n+1</sub></th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">Error</th>';
    html += '</tr>';
    
    for (let it of result.iterations.slice(0, 15)) {
        html += '<tr>';
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.iter}</td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.x.toFixed(6)}</td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.fx.toFixed(8)}</td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.fpx.toFixed(8)}</td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;"><strong>${it.xNext.toFixed(6)}</strong></td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.error.toFixed(8)}</td>`;
        html += '</tr>';
    }
    
    html += '</table></div>';
    html += '</div>';
    
    resultDiv.innerHTML = html;
    resultDiv.classList.add('show');
}

// ==================== SECANTE ====================
function calculateSecante() {
    const funcion = document.getElementById('sec-funcion').value;
    const x0 = parseFloat(document.getElementById('sec-x0').value);
    const x1 = parseFloat(document.getElementById('sec-x1').value);
    const tol = parseFloat(document.getElementById('sec-tol').value);
    const maxIter = parseInt(document.getElementById('sec-iter').value);
    const resultDiv = document.getElementById('secante-result');
    
    try {
        const result = metodoSecante(funcion, x0, x1, tol, maxIter);
        mostrarResultadoSecante(result, funcion, resultDiv);
    } catch (error) {
        showError(resultDiv, error.message);
    }
}

function metodoSecante(funcion, x0, x1, tol, maxIter) {
    const iterations = [];
    let xPrev = x0;
    let x = x1;
    
    for (let i = 0; i < maxIter; i++) {
        const fxPrev = evaluarFuncion(funcion, xPrev);
        const fx = evaluarFuncion(funcion, x);
        
        if (Math.abs(fx - fxPrev) < 1e-10) {
            throw new Error('División por cero en la secante');
        }
        
        const xNext = x - fx * (x - xPrev) / (fx - fxPrev);
        const error = Math.abs(xNext - x);
        
        iterations.push({
            iter: i + 1,
            x0: xPrev,
            x1: x,
            fx0: fxPrev,
            fx1: fx,
            xNext: xNext,
            error: error
        });
        
        if (error < tol) {
            x = xNext;
            break;
        }
        
        xPrev = x;
        x = xNext;
    }
    
    return { raiz: x, iterations };
}

function mostrarResultadoSecante(result, funcion, resultDiv) {
    let html = '<h3>✓ Resultado - Método de la Secante</h3>';
    html += `<div class="result-item" style="background: #fff3cd; border-left-color: #ffc107;">
                <strong>Raíz encontrada: x =</strong> <span style="color: #ff6b6b; font-size: 1.2em;">${result.raiz.toFixed(6)}</span><br>
                <strong>f(x) =</strong> <span>${evaluarFuncion(funcion, result.raiz).toFixed(8)}</span>
            </div>`;
    
    html += '<div class="steps" style="margin-top: 20px;">';
    html += '<h4>📋 FÓRMULA DEL MÉTODO DE LA SECANTE:</h4>';
    html += '<div style="background: #e8f4f8; padding: 15px; border-radius: 5px; margin: 10px 0; border-left: 4px solid #0066cc;">';
    html += '<p style="font-family: monospace;"><strong>x<sub>n+1</sub> = x<sub>n</sub> - f(x<sub>n</sub>) · (x<sub>n</sub> - x<sub>n-1</sub>) / (f(x<sub>n</sub>) - f(x<sub>n-1</sub>))</strong></p>';
    html += '<p>Similar a Newton pero sin necesidad de la derivada</p>';
    html += '</div>';
    
    html += '<h4 style="margin-top: 20px;">📊 ITERACIONES:</h4>';
    html += '<div style="overflow-x: auto;">';
    html += '<table style="width: 100%; border-collapse: collapse; font-size: 0.85em;">';
    html += '<tr style="background: #f8f9fa;">';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">Iter</th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">x<sub>n-1</sub></th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">x<sub>n</sub></th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">f(x<sub>n</sub>)</th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">x<sub>n+1</sub></th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">Error</th>';
    html += '</tr>';
    
    for (let it of result.iterations.slice(0, 15)) {
        html += '<tr>';
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.iter}</td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.x0.toFixed(6)}</td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.x1.toFixed(6)}</td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.fx1.toFixed(8)}</td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;"><strong>${it.xNext.toFixed(6)}</strong></td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.error.toFixed(8)}</td>`;
        html += '</tr>';
    }
    
    html += '</table></div>';
    html += '</div>';
    
    resultDiv.innerHTML = html;
    resultDiv.classList.add('show');
}

// ==================== SUSTITUCIÓN SUCESIVA ====================
function calculateSustitucionSucesiva() {
    const funcion = document.getElementById('sus-funcion').value;
    const x0 = parseFloat(document.getElementById('sus-x0').value);
    const tol = parseFloat(document.getElementById('sus-tol').value);
    const maxIter = parseInt(document.getElementById('sus-iter').value);
    const resultDiv = document.getElementById('sucesiva-result');
    
    try {
        const result = metodoSustitucionSucesiva(funcion, x0, tol, maxIter);
        mostrarResultadoSustitucionSucesiva(result, funcion, resultDiv);
    } catch (error) {
        showError(resultDiv, error.message);
    }
}

function metodoSustitucionSucesiva(funcion, x0, tol, maxIter) {
    const iterations = [];
    let x = x0;
    
    for (let i = 0; i < maxIter; i++) {
        const xNext = evaluarFuncion(funcion, x);
        const error = Math.abs(xNext - x);
        
        iterations.push({
            iter: i + 1,
            x: x,
            gx: xNext,
            error: error
        });
        
        if (error < tol) {
            x = xNext;
            break;
        }
        
        x = xNext;
    }
    
    return { raiz: x, iterations };
}

function mostrarResultadoSustitucionSucesiva(result, funcion, resultDiv) {
    let html = '<h3>✓ Resultado - Método de Sustitución Sucesiva (Punto Fijo)</h3>';
    html += `<div class="result-item" style="background: #fff3cd; border-left-color: #ffc107;">
                <strong>Solución encontrada: x =</strong> <span style="color: #ff6b6b; font-size: 1.2em;">${result.raiz.toFixed(6)}</span><br>
                <strong>g(x) - x =</strong> <span>${(evaluarFuncion(funcion, result.raiz) - result.raiz).toFixed(8)}</span>
            </div>`;
    
    html += '<div class="steps" style="margin-top: 20px;">';
    html += '<h4>📋 FÓRMULA DE PUNTO FIJO:</h4>';
    html += '<div style="background: #e8f4f8; padding: 15px; border-radius: 5px; margin: 10px 0; border-left: 4px solid #0066cc;">';
    html += '<p style="font-family: monospace;"><strong>x<sub>n+1</sub> = g(x<sub>n</sub>)</strong></p>';
    html += '<p>Encuentra el punto donde x = g(x)</p>';
    html += '</div>';
    
    html += '<h4 style="margin-top: 20px;">📊 ITERACIONES:</h4>';
    html += '<div style="overflow-x: auto;">';
    html += '<table style="width: 100%; border-collapse: collapse; font-size: 0.85em;">';
    html += '<tr style="background: #f8f9fa;">';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">Iter</th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">x<sub>n</sub></th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">g(x<sub>n</sub>)</th>';
    html += '<th style="padding: 8px; border: 1px solid #ddd;">Error</th>';
    html += '</tr>';
    
    for (let it of result.iterations.slice(0, 15)) {
        html += '<tr>';
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.iter}</td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.x.toFixed(6)}</td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;"><strong>${it.gx.toFixed(6)}</strong></td>`;
        html += `<td style="padding: 8px; border: 1px solid #ddd;">${it.error.toFixed(8)}</td>`;
        html += '</tr>';
    }
    
    html += '</table></div>';
    html += '</div>';
    
    resultDiv.innerHTML = html;
    resultDiv.classList.add('show');
}
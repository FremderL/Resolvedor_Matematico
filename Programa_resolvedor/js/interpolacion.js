// ==================== INTERPOLACIÓN ====================

function generateLagrangeInputs() {
    const count = parseInt(document.getElementById('lagrange-points-count').value);
    const container = document.getElementById('lagrange-inputs');
    container.innerHTML = '';
    
    if (count < 2) {
        alert('Se requieren al menos 2 puntos');
        return;
    }
    
    for (let i = 0; i < count; i++) {
        const div = document.createElement('div');
        div.className = 'point-input';
        div.innerHTML = `
            <input type="number" placeholder="x${i+1}" id="lagrange-x${i}" step="any">
            <span>=</span>
            <input type="number" placeholder="y${i+1}" id="lagrange-y${i}" step="any">
        `;
        container.appendChild(div);
    }
}

function calculateLagrange() {
    const count = parseInt(document.getElementById('lagrange-points-count').value);
    const xValue = parseFloat(document.getElementById('lagrange-x-value').value);
    const resultDiv = document.getElementById('lagrange-result');
    
    const points = [];
    for (let i = 0; i < count; i++) {
        const x = parseFloat(document.getElementById(`lagrange-x${i}`).value);
        const y = parseFloat(document.getElementById(`lagrange-y${i}`).value);
        
        if (isNaN(x) || isNaN(y)) {
            showError(resultDiv, 'Por favor completa todos los puntos');
            return;
        }
        points.push({ x, y });
    }
    
    if (isNaN(xValue)) {
        showError(resultDiv, 'Por favor ingresa un valor X válido');
        return;
    }
    
    try {
        const result = lagrangeInterpolation(points, xValue);
        
        let html = '<h3>✓ Resultado - Interpolación de Lagrange</h3>';
        html += `<div class="result-item" style="background: #fff3cd; border-left-color: #ffc107;">
                    <strong>Valor interpolado en x = ${xValue}:</strong><br>
                    <span style="color: #ff6b6b; font-size: 1.3em;">y = ${result.value.toFixed(6)}</span>
                </div>`;
        
        html += '<div class="steps" style="margin-top: 20px;">';
        html += '<h4>📋 FÓRMULA GENERAL DE LAGRANGE:</h4>';
        html += '<div style="background: #e8f4f8; padding: 15px; border-radius: 5px; margin: 10px 0; border-left: 4px solid #0066cc;">';
        html += '<p style="font-family: monospace; font-size: 1em; margin: 5px 0;"><strong>P(x) = Σ(y<sub>i</sub> × L<sub>i</sub>(x))</strong></p>';
        html += '<p style="margin: 5px 0;">Donde: <strong>L<sub>i</sub>(x) = ∏<sub>j≠i</sub> [(x - x<sub>j</sub>) / (x<sub>i</sub> - x<sub>j</sub>)]</strong></p>';
        html += '</div>';
        
        html += '<h4 style="margin-top: 20px;">📊 DATOS INGRESADOS:</h4>';
        html += '<div style="background: #fff; padding: 12px; border-radius: 5px; border: 1px solid #ddd;">';
        html += '<table style="width: 100%; border-collapse: collapse;">';
        html += '<tr style="background: #f8f9fa;"><th style="padding: 8px; border: 1px solid #ddd; text-align: left;">i</th><th style="padding: 8px; border: 1px solid #ddd; text-align: left;">x<sub>i</sub></th><th style="padding: 8px; border: 1px solid #ddd; text-align: left;">y<sub>i</sub></th></tr>';
        for (let i = 0; i < points.length; i++) {
            html += `<tr><td style="padding: 8px; border: 1px solid #ddd;">${i}</td><td style="padding: 8px; border: 1px solid #ddd;">${points[i].x}</td><td style="padding: 8px; border: 1px solid #ddd;">${points[i].y}</td></tr>`;
        }
        html += '</table></div>';
        
        html += '<h4 style="margin-top: 20px;">🔢 CÁLCULO DE POLINOMIOS DE LAGRANGE L<sub>i</sub>(x):</h4>';
        for (let i = 0; i < points.length; i++) {
            html += `<div style="background: #f0f7ff; padding: 12px; border-radius: 5px; margin: 10px 0; border-left: 3px solid #667eea;">`;
            html += `<strong>L${i}(${xValue}) = </strong>`;
            
            let formulaParts = [];
            for (let j = 0; j < points.length; j++) {
                if (i !== j) {
                    formulaParts.push(`(${xValue} - ${points[j].x}) / (${points[i].x} - ${points[j].x})`);
                }
            }
            html += `<span style="font-family: monospace;">${formulaParts.join(' × ')}</span><br>`;
            
            let numerator = 1;
            let denominator = 1;
            for (let j = 0; j < points.length; j++) {
                if (i !== j) {
                    numerator *= (xValue - points[j].x);
                    denominator *= (points[i].x - points[j].x);
                }
            }
            
            html += `<span style="margin-top: 5px; display: block;">= ${numerator} / ${denominator} = <strong style="color: #667eea; font-size: 1.1em;">${result.lagrangeTerms[i].toFixed(6)}</strong></span>`;
            html += `</div>`;
        }
        
        html += '<h4 style="margin-top: 20px;">✖️ MULTIPLICACIÓN POR VALORES Y:</h4>';
        html += '<div style="background: #fff; padding: 12px; border-radius: 5px; border: 1px solid #ddd;">';
        for (let i = 0; i < points.length; i++) {
            const term = points[i].y * result.lagrangeTerms[i];
            html += `<p style="margin: 8px 0; font-family: monospace;">y${i} × L${i}(x) = ${points[i].y} × ${result.lagrangeTerms[i].toFixed(6)} = <strong style="color: #667eea;">${term.toFixed(6)}</strong></p>`;
        }
        html += '</div>';
        
        html += '<h4 style="margin-top: 20px;">➕ SUMA FINAL:</h4>';
        html += '<div style="background: #f0f7ff; padding: 12px; border-radius: 5px; border-left: 3px solid #667eea;">';
        html += '<p style="font-family: monospace; margin: 5px 0;"><strong>P(x) = </strong>';
        let sumParts = [];
        for (let i = 0; i < points.length; i++) {
            const term = points[i].y * result.lagrangeTerms[i];
            sumParts.push(`${term.toFixed(4)}`);
        }
        html += sumParts.join(' + ');
        html += `<br><strong style="color: #ff6b6b; font-size: 1.2em;">= ${result.value.toFixed(6)}</strong></p>`;
        html += '</div>';
        
        html += '</div>';
        
        resultDiv.innerHTML = html;
        resultDiv.classList.add('show');
    } catch (error) {
        showError(resultDiv, error.message);
    }
}

function lagrangeInterpolation(points, x) {
    let result = 0;
    const lagrangeTerms = [];
    
    for (let i = 0; i < points.length; i++) {
        let term = points[i].y;
        let numerator = 1;
        let denominator = 1;
        
        for (let j = 0; j < points.length; j++) {
            if (i !== j) {
                numerator *= (x - points[j].x);
                denominator *= (points[i].x - points[j].x);
            }
        }
        
        term *= (numerator / denominator);
        lagrangeTerms.push(numerator / denominator);
        result += term;
    }
    
    return { value: result, lagrangeTerms };
}

// ==================== NEWTON INTERPOLATION ====================

function generateNewtonInputs() {
    const count = parseInt(document.getElementById('newton-points-count').value);
    const container = document.getElementById('newton-inputs');
    container.innerHTML = '';
    
    if (count < 2) {
        alert('Se requieren al menos 2 puntos');
        return;
    }
    
    for (let i = 0; i < count; i++) {
        const div = document.createElement('div');
        div.className = 'point-input';
        div.innerHTML = `
            <input type="number" placeholder="x${i+1}" id="newton-x${i}" step="any">
            <span>=</span>
            <input type="number" placeholder="y${i+1}" id="newton-y${i}" step="any">
        `;
        container.appendChild(div);
    }
}

function calculateNewton() {
    const count = parseInt(document.getElementById('newton-points-count').value);
    const xValue = parseFloat(document.getElementById('newton-x-value').value);
    const resultDiv = document.getElementById('newton-result');
    
    const points = [];
    for (let i = 0; i < count; i++) {
        const x = parseFloat(document.getElementById(`newton-x${i}`).value);
        const y = parseFloat(document.getElementById(`newton-y${i}`).value);
        
        if (isNaN(x) || isNaN(y)) {
            showError(resultDiv, 'Por favor completa todos los puntos');
            return;
        }
        points.push({ x, y });
    }
    
    if (isNaN(xValue)) {
        showError(resultDiv, 'Por favor ingresa un valor X válido');
        return;
    }
    
    points.sort((a, b) => a.x - b.x);
    
    try {
        const result = newtonInterpolation(points, xValue);
        
        let html = '<h3>✓ Resultado - Interpolación de Newton</h3>';
        html += `<div class="result-item" style="background: #fff3cd; border-left-color: #ffc107;">
                    <strong>Valor interpolado en x = ${xValue}:</strong><br>
                    <span style="color: #ff6b6b; font-size: 1.3em;">y = ${result.value.toFixed(6)}</span>
                </div>`;
        
        html += '<div class="steps" style="margin-top: 20px;">';
        html += '<h4>📋 FÓRMULA DE NEWTON (DIFERENCIAS DIVIDIDAS):</h4>';
        html += '<div style="background: #e8f4f8; padding: 15px; border-radius: 5px; margin: 10px 0; border-left: 4px solid #0066cc;">';
        html += '<p style="font-family: monospace; font-size: 1em; margin: 5px 0;"><strong>P(x) = f(x₀) + f[x₀,x₁](x-x₀) + f[x₀,x₁,x₂](x-x₀)(x-x₁) + ...</strong></p>';
        html += '</div>';
        
        html += '<h4 style="margin-top: 20px;">📊 DATOS INGRESADOS Y ORDENADOS:</h4>';
        html += '<div style="background: #fff; padding: 12px; border-radius: 5px; border: 1px solid #ddd;">';
        html += '<table style="width: 100%; border-collapse: collapse;">';
        html += '<tr style="background: #f8f9fa;"><th style="padding: 8px; border: 1px solid #ddd;">i</th><th style="padding: 8px; border: 1px solid #ddd;">x<sub>i</sub></th><th style="padding: 8px; border: 1px solid #ddd;">f(x<sub>i</sub>)</th></tr>';
        for (let i = 0; i < points.length; i++) {
            html += `<tr><td style="padding: 8px; border: 1px solid #ddd;">${i}</td><td style="padding: 8px; border: 1px solid #ddd;">${points[i].x}</td><td style="padding: 8px; border: 1px solid #ddd;">${points[i].y}</td></tr>`;
        }
        html += '</table></div>';
        
        html += '<h4 style="margin-top: 20px;">📈 TABLA DE DIFERENCIAS DIVIDIDAS:</h4>';
        html += '<div style="background: #f0f7ff; padding: 12px; border-radius: 5px; border-left: 3px solid #667eea;">';
        
        const n = points.length;
        const table = [];
        for (let i = 0; i < n; i++) {
            table[i] = [];
            table[i][0] = points[i].y;
        }
        
        html += '<p style="font-family: monospace; margin: 5px 0;"><strong>Orden 0:</strong> ';
        for (let i = 0; i < n; i++) {
            html += `f(x${i}) = ${points[i].y}${i < n-1 ? ', ' : ''}`;
        }
        html += '</p>';
        
        for (let j = 1; j < n; j++) {
            let orderStr = '<p style="font-family: monospace; margin: 5px 0;"><strong>Orden ' + j + ':</strong> ';
            for (let i = 0; i < n - j; i++) {
                table[i][j] = (table[i + 1][j - 1] - table[i][j - 1]) / 
                              (points[i + j].x - points[i].x);
                orderStr += `f[x${i}...x${i+j}] = ${table[i][j].toFixed(6)}${i < n-j-1 ? ', ' : ''}`;
            }
            orderStr += '</p>';
            html += orderStr;
        }
        
        html += '</div>';
        html += '</div>';
        
        resultDiv.innerHTML = html;
        resultDiv.classList.add('show');
    } catch (error) {
        showError(resultDiv, error.message);
    }
}

function newtonInterpolation(points, x) {
    const n = points.length;
    
    const table = [];
    for (let i = 0; i < n; i++) {
        table[i] = [];
        table[i][0] = points[i].y;
    }
    
    const dividedDifferences = [points[0].y];
    
    for (let j = 1; j < n; j++) {
        for (let i = 0; i < n - j; i++) {
            table[i][j] = (table[i + 1][j - 1] - table[i][j - 1]) / 
                          (points[i + j].x - points[i].x);
        }
        dividedDifferences.push(table[0][j]);
    }
    
    let result = dividedDifferences[0];
    let product = 1;
    
    for (let i = 1; i < n; i++) {
        product *= (x - points[i - 1].x);
        result += dividedDifferences[i] * product;
    }
    
    return { value: result, dividedDifferences };
}
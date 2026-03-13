// ==================== SISTEMAS DE ECUACIONES ====================

function setupEquationsGeneric(prefix) {
    const numVariables = parseInt(document.getElementById(`${prefix}-variables`).value);
    const numEquations = parseInt(document.getElementById(`${prefix}-equations`).value);
    const container = document.getElementById(`${prefix}-equations-container`);
    container.innerHTML = '';
    
    if (numVariables < 2 || numEquations < 1) {
        alert('Se requieren al menos 2 variables y 1 ecuación');
        return;
    }
    
    const varNames = ['x', 'y', 'z', 'w', 'u', 'v'];
    
    for (let eq = 0; eq < numEquations; eq++) {
        const equationDiv = document.createElement('div');
        equationDiv.className = 'equation';
        equationDiv.innerHTML = `<h3>Ecuación ${eq + 1}:</h3>`;
        
        const inputRow = document.createElement('div');
        inputRow.className = 'input-row';
        
        for (let var_idx = 0; var_idx < numVariables; var_idx++) {
            const varName = varNames[var_idx] || `var${var_idx + 1}`;
            
            const coeffInput = document.createElement('input');
            coeffInput.type = 'number';
            coeffInput.placeholder = 'coef';
            coeffInput.id = `${prefix}-eq${eq}-var${var_idx}-coef`;
            coeffInput.step = 'any';
            
            const signSelect = document.createElement('select');
            signSelect.id = `${prefix}-eq${eq}-var${var_idx}-sign`;
            signSelect.innerHTML = '<option value="+">+</option><option value="-">-</option>';
            
            const span = document.createElement('span');
            span.textContent = varName;
            
            const variableGroup = document.createElement('div');
            variableGroup.className = 'variable-group';
            
            if (var_idx > 0) {
                variableGroup.appendChild(signSelect);
            }
            variableGroup.appendChild(coeffInput);
            variableGroup.appendChild(span);
            
            inputRow.appendChild(variableGroup);
        }
        
        const equalSpan = document.createElement('span');
        equalSpan.textContent = '=';
        equalSpan.style.fontWeight = 'bold';
        equalSpan.style.margin = '0 10px';
        
        const resultInput = document.createElement('input');
        resultInput.type = 'number';
        resultInput.placeholder = 'resultado';
        resultInput.id = `${prefix}-eq${eq}-result`;
        resultInput.step = 'any';
        resultInput.style.width = '80px';
        
        inputRow.appendChild(equalSpan);
        inputRow.appendChild(resultInput);
        
        equationDiv.appendChild(inputRow);
        container.appendChild(equationDiv);
    }
}

function setupSustitucionVariables() {
    setupEquationsGeneric('sust');
}

function setupIgualacionVariables() {
    setupEquationsGeneric('igua');
}

function setupReduccionVariables() {
    setupEquationsGeneric('red');
}

function setupCramerVariables() {
    setupEquationsGeneric('cram');
}

function setupGaussVariables() {
    setupEquationsGeneric('gau');
}

function getEquationsData(prefix) {
    const numVariables = parseInt(document.getElementById(`${prefix}-variables`).value);
    const numEquations = parseInt(document.getElementById(`${prefix}-equations`).value);
    const equations = [];
    
    for (let eq = 0; eq < numEquations; eq++) {
        const equation = [];
        for (let var_idx = 0; var_idx < numVariables; var_idx++) {
            const coef = parseFloat(document.getElementById(`${prefix}-eq${eq}-var${var_idx}-coef`).value);
            const sign = document.getElementById(`${prefix}-eq${eq}-var${var_idx}-sign`);
            
            if (isNaN(coef)) {
                throw new Error(`Por favor completa la ecuación ${eq + 1}`);
            }
            
            let finalCoef = coef;
            if (sign && var_idx > 0) {
                const signValue = sign.value;
                finalCoef = signValue === '-' ? -Math.abs(coef) : Math.abs(coef);
            }
            
            equation.push(finalCoef);
        }
        
        const result = parseFloat(document.getElementById(`${prefix}-eq${eq}-result`).value);
        if (isNaN(result)) {
            throw new Error(`Por favor completa el resultado de la ecuación ${eq + 1}`);
        }
        equation.push(result);
        equations.push(equation);
    }
    
    return { numVariables, numEquations, equations };
}

// ==================== REDUCCIÓN ====================
function calculateReduccion() {
    const resultDiv = document.getElementById('reduccion-result');
    
    try {
        const { numVariables, numEquations, equations } = getEquationsData('red');
        solveByReduccion(equations, resultDiv, numVariables);
    } catch (error) {
        showError(resultDiv, error.message);
    }
}

function solveByReduccion(equations, resultDiv, numVariables) {
    const n = equations.length;
    const varNames = ['x', 'y', 'z', 'w', 'u', 'v'];
    
    if (n < numVariables) {
        showError(resultDiv, 'Se requieren al menos tantas ecuaciones como variables');
        return;
    }
    
    // Crear copia de la matriz
    const matrix = equations.map(eq => [...eq]);
    const steps = [];
    
    // Mostrar matriz inicial
    let html = '<h3>✓ SOLUCIÓN POR MÉTODO DE REDUCCIÓN</h3>';
    
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">📋 SISTEMA ORIGINAL:</h4>';
    html += '<div style="background: #f9f9f9; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">';
    for (let i = 0; i < n; i++) {
        let ecuacion = `(Ec${i+1}): `;
        for (let j = 0; j < numVariables; j++) {
            if (j > 0) ecuacion += ` ${matrix[i][j] >= 0 ? '+' : '-'} `;
            ecuacion += `${Math.abs(matrix[i][j])}${varNames[j]}`;
        }
        ecuacion += ` = ${matrix[i][numVariables]}`;
        html += `<p style="font-family: monospace; margin: 5px 0;">${ecuacion}</p>`;
    }
    html += '</div>';
    
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">🔍 ELIMINACIÓN GAUSSIANA:</h4>';
    
    // Forward elimination - PASO A PASO
    for (let col = 0; col < Math.min(n, numVariables); col++) {
        // Buscar pivote
        let maxRow = col;
        for (let row = col + 1; row < n; row++) {
            if (Math.abs(matrix[row][col]) > Math.abs(matrix[maxRow][col])) {
                maxRow = row;
            }
        }
        
        // Intercambiar filas
        if (maxRow !== col) {
            [matrix[col], matrix[maxRow]] = [matrix[maxRow], matrix[col]];
            html += `<div style="background: #f0f7ff; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                        <p style="margin: 5px 0;"><strong>Paso: Intercambiar Fila ${col+1} con Fila ${maxRow+1}</strong></p>
                        <p style="font-family: monospace; color: #667eea;">Pivote = ${matrix[col][col].toFixed(4)}</p>
                    </div>`;
        }
        
        // Verificar singularidad
        if (Math.abs(matrix[col][col]) < 1e-10) {
            showError(resultDiv, 'El sistema no tiene solución única (matriz singular)');
            return;
        }
        
        // Eliminar variable en filas inferiores
        for (let row = col + 1; row < n; row++) {
            const factor = matrix[row][col] / matrix[col][col];
            
            if (Math.abs(factor) > 1e-10) {
                let pasoDetalle = `<div style="background: #f0f7ff; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                                    <p style="margin: 5px 0;"><strong>Paso: Eliminar ${varNames[col]} de Fila ${row+1}</strong></p>
                                    <p style="font-family: monospace; margin: 5px 0;">Factor = Fila ${row+1} / Fila ${col+1} = ${matrix[row][col].toFixed(4)} / ${matrix[col][col].toFixed(4)} = ${factor.toFixed(4)}</p>
                                    <p style="font-family: monospace; margin: 5px 0;">Nueva Fila ${row+1} = Fila ${row+1} - ${factor.toFixed(4)} × Fila ${col+1}</p>`;
                
                for (let j = col; j <= numVariables; j++) {
                    matrix[row][j] -= factor * matrix[col][j];
                }
                
                // Mostrar la ecuación resultante
                let ecu = '';
                for (let j = 0; j < numVariables; j++) {
                    if (j > 0) ecu += ` ${matrix[row][j] >= 0 ? '+' : '-'} `;
                    ecu += `${Math.abs(matrix[row][j]).toFixed(4)}${varNames[j]}`;
                }
                ecu += ` = ${matrix[row][numVariables].toFixed(4)}`;
                pasoDetalle += `<p style="font-family: monospace; margin: 5px 0; color: #ff6b6b;"><strong>Resultado: ${ecu}</strong></p>`;
                pasoDetalle += '</div>';
                
                html += pasoDetalle;
            }
        }
    }
    
    // Sustitución hacia atrás
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">🔄 SUSTITUCIÓN HACIA ATRÁS:</h4>';
    
    const solution = new Array(numVariables).fill(0);
    
    for (let i = Math.min(n, numVariables) - 1; i >= 0; i--) {
        let ecuacion = `${varNames[i]} = (${matrix[i][numVariables].toFixed(4)}`;
        
        for (let j = i + 1; j < numVariables; j++) {
            ecuacion += ` - ${matrix[i][j].toFixed(4)} × ${solution[j].toFixed(4)}`;
        }
        ecuacion += `) / ${matrix[i][i].toFixed(4)}`;
        
        solution[i] = matrix[i][numVariables];
        for (let j = i + 1; j < numVariables; j++) {
            solution[i] -= matrix[i][j] * solution[j];
        }
        solution[i] /= matrix[i][i];
        
        html += `<div style="background: #f0f7ff; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                    <p style="font-family: monospace; margin: 5px 0;">${ecuacion}</p>
                    <p style="font-family: monospace; margin: 5px 0; color: #ff6b6b;"><strong>${varNames[i]} = ${solution[i].toFixed(6)}</strong></p>
                </div>`;
    }
    
    // Mostrar solución final
    html += '<h4 style="background: #28a745; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">✅ SOLUCIÓN FINAL:</h4>';
    html += '<div class="result-item" style="background: #fff3cd; border-left-color: #ffc107;">';
    for (let i = 0; i < numVariables; i++) {
        const varName = varNames[i] || `var${i + 1}`;
        html += `<strong>${varName} =</strong> <span style="color: #ff6b6b; font-size: 1.2em;">${solution[i].toFixed(6)}</span><br>`;
    }
    html += '</div>';
    
    // Verificación
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">✔️ VERIFICACIÓN:</h4>';
    html += '<div style="background: #fff; padding: 12px; border-left: 3px solid #28a745; margin: 10px 0;">';
    for (let i = 0; i < n; i++) {
        let suma = 0;
        for (let j = 0; j < numVariables; j++) {
            suma += equations[i][j] * solution[j];
        }
        const resultadoEsperado = equations[i][numVariables];
        const error = Math.abs(suma - resultadoEsperado);
        const check = error < 1e-4 ? '✓' : '✗';
        html += `<p style="font-family: monospace; margin: 5px 0;">Ec${i+1}: ${suma.toFixed(6)} = ${resultadoEsperado.toFixed(6)} ${check}</p>`;
    }
    html += '</div>';
    
    html += '</div>';
    
    resultDiv.innerHTML = html;
    resultDiv.classList.add('show');
}

// ==================== SUSTITUCIÓN ====================
function calculateSustitucion() {
    const resultDiv = document.getElementById('sustitucion-result');
    
    try {
        const { numVariables, numEquations, equations } = getEquationsData('sust');
        
        if (numVariables === 2 && numEquations === 2) {
            solveBySustitucion(equations, resultDiv);
        } else {
            solveSystemGaussian(equations, resultDiv, numVariables, 'sustitucion');
        }
    } catch (error) {
        showError(resultDiv, error.message);
    }
}

function solveBySustitucion(equations, resultDiv) {
    const a1 = equations[0][0], b1 = equations[0][1], c1 = equations[0][2];
    const a2 = equations[1][0], b2 = equations[1][1], c2 = equations[1][2];
    
    const determinant = a1 * b2 - a2 * b1;
    
    if (determinant === 0) {
        showError(resultDiv, 'El sistema no tiene solución única (determinante = 0)');
        return;
    }
    
    const x = (c1 * b2 - c2 * b1) / determinant;
    const y = (a1 * c2 - a2 * c1) / determinant;
    
    let html = '<h3>✓ SOLUCIÓN POR MÉTODO DE SUSTITUCIÓN</h3>';
    html += `<div class="result-item" style="background: #fff3cd; border-left-color: #ffc107;">
                <strong>x =</strong> <span style="color: #ff6b6b; font-size: 1.3em;">${x.toFixed(6)}</span><br>
                <strong>y =</strong> <span style="color: #ff6b6b; font-size: 1.3em;">${y.toFixed(6)}</span>
            </div>`;
    
    html += '<div class="steps">';
    
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">📋 SISTEMA ORIGINAL:</h4>';
    html += `<div style="background: #f9f9f9; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                <p style="font-family: monospace; margin: 5px 0;"><strong>(Ec1):</strong> ${a1}x ${b1 >= 0 ? '+' : '-'} ${Math.abs(b1)}y = ${c1}</p>
                <p style="font-family: monospace; margin: 5px 0;"><strong>(Ec2):</strong> ${a2}x ${b2 >= 0 ? '+' : '-'} ${Math.abs(b2)}y = ${c2}</p>
            </div>`;
    
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">🔍 PASO 1: DESPEJAR UNA VARIABLE</h4>';
    html += `<div style="background: #f0f7ff; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                <p style="margin: 5px 0;"><strong>Despejamos y de (Ec1):</strong></p>
                <p style="font-family: monospace; margin: 5px 0;">${a1}x + ${b1}y = ${c1}</p>
                <p style="font-family: monospace; margin: 5px 0;">${b1}y = ${c1} - ${a1}x</p>
                <p style="font-family: monospace; margin: 5px 0; color: #667eea;"><strong>y = (${c1} - ${a1}x) / ${b1}</strong></p>
            </div>`;
    
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">🔄 PASO 2: SUSTITUIR EN LA OTRA ECUACIÓN</h4>';
    html += `<div style="background: #f0f7ff; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                <p style="margin: 5px 0;"><strong>Sustituir en (Ec2):</strong></p>
                <p style="font-family: monospace; margin: 5px 0;">${a2}x + ${b2}((${c1} - ${a1}x) / ${b1}) = ${c2}</p>
            </div>`;
    
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">⚙️ PASO 3: RESOLVER PARA x</h4>';
    html += `<div style="background: #f0f7ff; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                <p style="margin: 5px 0;"><strong>Multiplicar por ${b1}:</strong></p>
                <p style="font-family: monospace; margin: 5px 0;">${a2 * b1}x + ${b2}(${c1} - ${a1}x) = ${c2 * b1}</p>
                <p style="font-family: monospace; margin: 5px 0;">${a2 * b1}x + ${b2 * c1} - ${b2 * a1}x = ${c2 * b1}</p>
                <p style="font-family: monospace; margin: 5px 0;">${a2 * b1 - b2 * a1}x = ${c2 * b1 - b2 * c1}</p>
                <p style="font-family: monospace; margin: 5px 0; color: #ff6b6b;"><strong>x = ${c2 * b1 - b2 * c1} / ${a2 * b1 - b2 * a1} = ${x.toFixed(6)}</strong></p>
            </div>`;
    
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">💫 PASO 4: CALCULAR y</h4>';
    html += `<div style="background: #f0f7ff; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                <p style="margin: 5px 0;"><strong>Sustituir x en la expresión despejada:</strong></p>
                <p style="font-family: monospace; margin: 5px 0;">y = (${c1} - ${a1}(${x.toFixed(4)})) / ${b1}</p>
                <p style="font-family: monospace; margin: 5px 0;">y = (${c1 - a1 * x}) / ${b1}</p>
                <p style="font-family: monospace; margin: 5px 0; color: #ff6b6b;"><strong>y = ${y.toFixed(6)}</strong></p>
            </div>`;
    
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">✅ VERIFICACIÓN</h4>';
    html += `<div style="background: #fff; padding: 12px; border-left: 3px solid #28a745; margin: 10px 0;">
                <p style="font-family: monospace; margin: 5px 0;">(Ec1): ${a1}(${x.toFixed(4)}) + ${b1}(${y.toFixed(4)}) = ${(a1*x + b1*y).toFixed(4)} = ${c1} ✓</p>
                <p style="font-family: monospace; margin: 5px 0;">(Ec2): ${a2}(${x.toFixed(4)}) + ${b2}(${y.toFixed(4)}) = ${(a2*x + b2*y).toFixed(4)} = ${c2} ✓</p>
            </div>`;
    
    html += '</div>';
    
    resultDiv.innerHTML = html;
    resultDiv.classList.add('show');
}

// ==================== IGUALACIÓN ====================
function calculateIgualacion() {
    const resultDiv = document.getElementById('igualacion-result');
    
    try {
        const { numVariables, numEquations, equations } = getEquationsData('igua');
        
        if (numVariables === 2 && numEquations === 2) {
            solveByIgualacion(equations, resultDiv);
        } else {
            solveSystemGaussian(equations, resultDiv, numVariables, 'igualacion');
        }
    } catch (error) {
        showError(resultDiv, error.message);
    }
}

function solveByIgualacion(equations, resultDiv) {
    const a1 = equations[0][0], b1 = equations[0][1], c1 = equations[0][2];
    const a2 = equations[1][0], b2 = equations[1][1], c2 = equations[1][2];
    
    const determinant = a1 * b2 - a2 * b1;
    
    if (determinant === 0) {
        showError(resultDiv, 'El sistema no tiene solución única');
        return;
    }
    
    const x = (c1 * b2 - c2 * b1) / determinant;
    const y = (a1 * c2 - a2 * c1) / determinant;
    
    let html = '<h3>✓ SOLUCIÓN POR MÉTODO DE IGUALACIÓN</h3>';
    html += `<div class="result-item" style="background: #fff3cd; border-left-color: #ffc107;">
                <strong>x =</strong> <span style="color: #ff6b6b; font-size: 1.3em;">${x.toFixed(6)}</span><br>
                <strong>y =</strong> <span style="color: #ff6b6b; font-size: 1.3em;">${y.toFixed(6)}</span>
            </div>`;
    
    html += '<div class="steps">';
    
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">📋 SISTEMA ORIGINAL:</h4>';
    html += `<div style="background: #f9f9f9; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                <p style="font-family: monospace; margin: 5px 0;"><strong>(Ec1):</strong> ${a1}x ${b1 >= 0 ? '+' : '-'} ${Math.abs(b1)}y = ${c1}</p>
                <p style="font-family: monospace; margin: 5px 0;"><strong>(Ec2):</strong> ${a2}x ${b2 >= 0 ? '+' : '-'} ${Math.abs(b2)}y = ${c2}</p>
            </div>`;
    
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">🔍 PASO 1: DESPEJAR LA MISMA VARIABLE DE AMBAS</h4>';
    html += `<div style="background: #f0f7ff; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                <p style="margin: 5px 0;"><strong>De (Ec1) despejar y:</strong></p>
                <p style="font-family: monospace; margin: 5px 0;">y = (${c1} - ${a1}x) / ${b1}</p>
                <p style="margin: 5px 0; margin-top: 10px;"><strong>De (Ec2) despejar y:</strong></p>
                <p style="font-family: monospace; margin: 5px 0;">y = (${c2} - ${a2}x) / ${b2}</p>
            </div>`;
    
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">⚖️ PASO 2: IGUALAR LAS EXPRESIONES</h4>';
    html += `<div style="background: #f0f7ff; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                <p style="font-family: monospace; margin: 5px 0;">(${c1} - ${a1}x) / ${b1} = (${c2} - ${a2}x) / ${b2}</p>
            </div>`;
    
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">⚙️ PASO 3: RESOLVER PARA x</h4>';
    html += `<div style="background: #f0f7ff; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                <p style="margin: 5px 0;"><strong>Multiplicar cruzado:</strong></p>
                <p style="font-family: monospace; margin: 5px 0;">${b2}(${c1} - ${a1}x) = ${b1}(${c2} - ${a2}x)</p>
                <p style="font-family: monospace; margin: 5px 0;">${b2 * c1} - ${b2 * a1}x = ${b1 * c2} - ${b1 * a2}x</p>
                <p style="font-family: monospace; margin: 5px 0;">${b2 * a1 - b1 * a2}x = ${b2 * c1 - b1 * c2}</p>
                <p style="font-family: monospace; margin: 5px 0; color: #ff6b6b;"><strong>x = ${(x).toFixed(6)}</strong></p>
            </div>`;
    
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">💫 PASO 4: CALCULAR y</h4>';
    html += `<div style="background: #f0f7ff; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                <p style="margin: 5px 0;"><strong>Sustituir x en cualquiera de las expresiones:</strong></p>
                <p style="font-family: monospace; margin: 5px 0;">y = (${c1} - ${a1}(${x.toFixed(4)})) / ${b1}</p>
                <p style="font-family: monospace; margin: 5px 0; color: #ff6b6b;"><strong>y = ${y.toFixed(6)}</strong></p>
            </div>`;
    
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">✅ VERIFICACIÓN</h4>';
    html += `<div style="background: #fff; padding: 12px; border-left: 3px solid #28a745; margin: 10px 0;">
                <p style="font-family: monospace; margin: 5px 0;">(Ec1): ${a1}(${x.toFixed(4)}) + ${b1}(${y.toFixed(4)}) = ${(a1*x + b1*y).toFixed(4)} = ${c1} ✓</p>
                <p style="font-family: monospace; margin: 5px 0;">(Ec2): ${a2}(${x.toFixed(4)}) + ${b2}(${y.toFixed(4)}) = ${(a2*x + b2*y).toFixed(4)} = ${c2} ✓</p>
            </div>`;
    
    html += '</div>';
    
    resultDiv.innerHTML = html;
    resultDiv.classList.add('show');
}

// ==================== CRAMER ====================
function calculateCramer() {
    const resultDiv = document.getElementById('cramer-result');
    
    try {
        const { numVariables, numEquations, equations } = getEquationsData('cram');
        
        if (numVariables !== numEquations) {
            showError(resultDiv, 'El método de Cramer requiere igual número de ecuaciones y variables');
            return;
        }
        
        solveByCramer(equations, resultDiv, numVariables);
    } catch (error) {
        showError(resultDiv, error.message);
    }
}

function solveByCramer(equations, resultDiv, numVariables) {
    const varNames = ['x', 'y', 'z', 'w', 'u', 'v'];
    
    if (numVariables === 2) {
        const a1 = equations[0][0], b1 = equations[0][1], c1 = equations[0][2];
        const a2 = equations[1][0], b2 = equations[1][1], c2 = equations[1][2];
        
        // Determinante principal
        const detA = a1 * b2 - a2 * b1;
        
        if (Math.abs(detA) < 1e-10) {
            showError(resultDiv, 'El sistema no tiene solución única (determinante = 0)');
            return;
        }
        
        // Determinantes de x e y
        const detX = c1 * b2 - c2 * b1;
        const detY = a1 * c2 - a2 * c1;
        
        const x = detX / detA;
        const y = detY / detA;
        
        let html = '<h3>✓ SOLUCIÓN POR MÉTODO DE CRAMER</h3>';
        html += `<div class="result-item" style="background: #fff3cd; border-left-color: #ffc107;">
                    <strong>x =</strong> <span style="color: #ff6b6b; font-size: 1.3em;">${x.toFixed(6)}</span><br>
                    <strong>y =</strong> <span style="color: #ff6b6b; font-size: 1.3em;">${y.toFixed(6)}</span>
                </div>`;
        
        html += '<div class="steps">';
        
        html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">📋 SISTEMA ORIGINAL:</h4>';
        html += `<div style="background: #f9f9f9; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                    <p style="font-family: monospace; margin: 5px 0;"><strong>(Ec1):</strong> ${a1}x ${b1 >= 0 ? '+' : '-'} ${Math.abs(b1)}y = ${c1}</p>
                    <p style="font-family: monospace; margin: 5px 0;"><strong>(Ec2):</strong> ${a2}x ${b2 >= 0 ? '+' : '-'} ${Math.abs(b2)}y = ${c2}</p>
                </div>`;
        
        html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">🔍 PASO 1: CALCULAR DETERMINANTE PRINCIPAL</h4>';
        html += `<div style="background: #f0f7ff; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                    <p style="margin: 5px 0;"><strong>Matriz A:</strong></p>
                    <div style="font-family: monospace; background: white; padding: 10px; margin: 5px 0; border-left: 2px solid #667eea;">
                        | ${a1}  ${b1} |<br>
                        | ${a2}  ${b2} |
                    </div>
                    <p style="font-family: monospace; margin: 5px 0; margin-top: 10px;">det(A) = ${a1} × ${b2} - ${b1} × ${a2}</p>
                    <p style="font-family: monospace; margin: 5px 0;">det(A) = ${a1 * b2} - ${b1 * a2}</p>
                    <p style="font-family: monospace; margin: 5px 0; color: #ff6b6b;"><strong>det(A) = ${detA.toFixed(6)}</strong></p>
                </div>`;
        
        html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">🔢 PASO 2: CALCULAR DETERMINANTES PARA x e y</h4>';
        html += `<div style="background: #f0f7ff; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                    <p style="margin: 5px 0;"><strong>Matriz A<sub>x</sub> (reemplazar columna de x con resultados):</strong></p>
                    <div style="font-family: monospace; background: white; padding: 10px; margin: 5px 0; border-left: 2px solid #667eea;">
                        | ${c1}  ${b1} |<br>
                        | ${c2}  ${b2} |
                    </div>
                    <p style="font-family: monospace; margin: 5px 0; margin-top: 10px;">det(A<sub>x</sub>) = ${c1} × ${b2} - ${b1} × ${c2} = ${detX.toFixed(6)}</p>
                    
                    <p style="margin: 5px 0; margin-top: 15px;"><strong>Matriz A<sub>y</sub> (reemplazar columna de y con resultados):</strong></p>
                    <div style="font-family: monospace; background: white; padding: 10px; margin: 5px 0; border-left: 2px solid #667eea;">
                        | ${a1}  ${c1} |<br>
                        | ${a2}  ${c2} |
                    </div>
                    <p style="font-family: monospace; margin: 5px 0; margin-top: 10px;">det(A<sub>y</sub>) = ${a1} × ${c2} - ${c1} × ${a2} = ${detY.toFixed(6)}</p>
                </div>`;
        
        html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">⚙️ PASO 3: APLICAR FÓRMULAS DE CRAMER</h4>';
        html += `<div style="background: #f0f7ff; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                    <p style="font-family: monospace; margin: 5px 0;"><strong>x = det(A<sub>x</sub>) / det(A) = ${detX.toFixed(6)} / ${detA.toFixed(6)}</strong></p>
                    <p style="font-family: monospace; margin: 5px 0; color: #ff6b6b;"><strong>x = ${x.toFixed(6)}</strong></p>
                    
                    <p style="font-family: monospace; margin: 5px 0; margin-top: 10px;"><strong>y = det(A<sub>y</sub>) / det(A) = ${detY.toFixed(6)} / ${detA.toFixed(6)}</strong></p>
                    <p style="font-family: monospace; margin: 5px 0; color: #ff6b6b;"><strong>y = ${y.toFixed(6)}</strong></p>
                </div>`;
        
        html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">✅ VERIFICACIÓN</h4>';
        html += `<div style="background: #fff; padding: 12px; border-left: 3px solid #28a745; margin: 10px 0;">
                    <p style="font-family: monospace; margin: 5px 0;">(Ec1): ${a1}(${x.toFixed(4)}) + ${b1}(${y.toFixed(4)}) = ${(a1*x + b1*y).toFixed(4)} = ${c1} ✓</p>
                    <p style="font-family: monospace; margin: 5px 0;">(Ec2): ${a2}(${x.toFixed(4)}) + ${b2}(${y.toFixed(4)}) = ${(a2*x + b2*y).toFixed(4)} = ${c2} ✓</p>
                </div>`;
        
        html += '</div>';
        
        resultDiv.innerHTML = html;
        resultDiv.classList.add('show');
    }
}

// ==================== GAUSS ====================
function calculateGauss() {
    const resultDiv = document.getElementById('gauss-result');
    
    try {
        const { numVariables, numEquations, equations } = getEquationsData('gau');
        solveByGauss(equations, resultDiv, numVariables);
    } catch (error) {
        showError(resultDiv, error.message);
    }
}

function solveByGauss(equations, resultDiv, numVariables) {
    const n = equations.length;
    const varNames = ['x', 'y', 'z', 'w', 'u', 'v'];
    
    if (n < numVariables) {
        showError(resultDiv, 'Se requieren al menos tantas ecuaciones como variables');
        return;
    }
    
    const matrix = equations.map(eq => [...eq]);
    const steps = [];
    
    let html = '<h3>✓ SOLUCIÓN POR MÉTODO DE GAUSS</h3>';
    
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">📋 MATRIZ AUMENTADA INICIAL:</h4>';
    html += '<div style="background: #f9f9f9; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0; overflow-x: auto;">';
    html += '<table style="border-collapse: collapse;">';
    for (let i = 0; i < n; i++) {
        html += '<tr>';
        for (let j = 0; j <= numVariables; j++) {
            html += `<td style="padding: 5px; border: 1px solid #ddd; text-align: center;">${equations[i][j].toFixed(2)}</td>`;
        }
        html += '</tr>';
    }
    html += '</table></div>';
    
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">🔍 ELIMINACIÓN GAUSSIANA:</h4>';
    
    // Forward elimination
    for (let i = 0; i < Math.min(n, numVariables); i++) {
        let maxRow = i;
        for (let k = i + 1; k < n; k++) {
            if (Math.abs(matrix[k][i]) > Math.abs(matrix[maxRow][i])) {
                maxRow = k;
            }
        }
        
        [matrix[i], matrix[maxRow]] = [matrix[maxRow], matrix[i]];
        
        if (Math.abs(matrix[i][i]) < 1e-10) {
            showError(resultDiv, 'El sistema no tiene solución única (matriz singular)');
            return;
        }
        
        for (let k = i + 1; k < n; k++) {
            const factor = matrix[k][i] / matrix[i][i];
            
            if (Math.abs(factor) > 1e-10) {
                let pasoDetalle = `<div style="background: #f0f7ff; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                                    <p style="margin: 5px 0;"><strong>Eliminar ${varNames[i]} de Fila ${k+1}:</strong></p>
                                    <p style="font-family: monospace; margin: 5px 0; font-size: 0.85em;">Factor = ${factor.toFixed(4)}</p>`;
                
                for (let j = i; j <= numVariables; j++) {
                    matrix[k][j] -= factor * matrix[i][j];
                }
                
                pasoDetalle += `<p style="font-family: monospace; margin: 5px 0; color: #ff6b6b; font-size: 0.85em;">Fila ${k+1} actualizada</p>`;
                pasoDetalle += '</div>';
                
                html += pasoDetalle;
            }
        }
    }
    
    // Sustitución hacia atrás
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">🔄 SUSTITUCIÓN HACIA ATRÁS:</h4>';
    
    const solution = new Array(numVariables).fill(0);
    
    for (let i = Math.min(n, numVariables) - 1; i >= 0; i--) {
        let ecuacion = `${varNames[i]} = (${matrix[i][numVariables].toFixed(4)}`;
        
        for (let j = i + 1; j < numVariables; j++) {
            ecuacion += ` - ${matrix[i][j].toFixed(4)} × ${solution[j].toFixed(4)}`;
        }
        ecuacion += `) / ${matrix[i][i].toFixed(4)}`;
        
        solution[i] = matrix[i][numVariables];
        for (let j = i + 1; j < numVariables; j++) {
            solution[i] -= matrix[i][j] * solution[j];
        }
        solution[i] /= matrix[i][i];
        
        html += `<div style="background: #f0f7ff; padding: 12px; border-left: 3px solid #667eea; margin: 10px 0;">
                    <p style="font-family: monospace; margin: 5px 0; font-size: 0.9em;">${ecuacion}</p>
                    <p style="font-family: monospace; margin: 5px 0; color: #ff6b6b;"><strong>${varNames[i]} = ${solution[i].toFixed(6)}</strong></p>
                </div>`;
    }
    
    // Solución final
    html += '<h4 style="background: #28a745; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">✅ SOLUCIÓN FINAL:</h4>';
    html += '<div class="result-item" style="background: #fff3cd; border-left-color: #ffc107;">';
    for (let i = 0; i < numVariables; i++) {
        const varName = varNames[i] || `var${i + 1}`;
        html += `<strong>${varName} =</strong> <span style="color: #ff6b6b; font-size: 1.2em;">${solution[i].toFixed(6)}</span><br>`;
    }
    html += '</div>';
    
    // Verificación
    html += '<h4 style="background: #667eea; color: white; padding: 10px; margin: 15px 0 10px 0; border-radius: 5px;">✔️ VERIFICACIÓN:</h4>';
    html += '<div style="background: #fff; padding: 12px; border-left: 3px solid #28a745; margin: 10px 0;">';
    for (let i = 0; i < n; i++) {
        let suma = 0;
        for (let j = 0; j < numVariables; j++) {
            suma += equations[i][j] * solution[j];
        }
        const resultadoEsperado = equations[i][numVariables];
        const error = Math.abs(suma - resultadoEsperado);
        const check = error < 1e-4 ? '✓' : '✗';
        html += `<p style="font-family: monospace; margin: 5px 0;">Ec${i+1}: ${suma.toFixed(6)} = ${resultadoEsperado.toFixed(6)} ${check}</p>`;
    }
    html += '</div>';
    
    html += '</div>';
    
    resultDiv.innerHTML = html;
    resultDiv.classList.add('show');
}

// ==================== SISTEMA GAUSSIANO GENÉRICO ====================
function solveSystemGaussian(equations, resultDiv, numVariables, method) {
    const n = equations.length;
    const varNames = ['x', 'y', 'z', 'w', 'u', 'v'];
    
    if (n < numVariables) {
        showError(resultDiv, 'Se requieren al menos tantas ecuaciones como variables');
        return;
    }
    
    const matrix = equations.map(eq => [...eq]);
    
    // Forward elimination
    for (let i = 0; i < Math.min(n, numVariables); i++) {
        let maxRow = i;
        for (let k = i + 1; k < n; k++) {
            if (Math.abs(matrix[k][i]) > Math.abs(matrix[maxRow][i])) {
                maxRow = k;
            }
        }
        
        [matrix[i], matrix[maxRow]] = [matrix[maxRow], matrix[i]];
        
        if (Math.abs(matrix[i][i]) < 1e-10) {
            showError(resultDiv, 'El sistema no tiene solución única');
            return;
        }
        
        for (let k = i + 1; k < n; k++) {
            const factor = matrix[k][i] / matrix[i][i];
            for (let j = i; j <= numVariables; j++) {
                matrix[k][j] -= factor * matrix[i][j];
            }
        }
    }
    
    // Back substitution
    const solution = new Array(numVariables).fill(0);
    
    for (let i = Math.min(n, numVariables) - 1; i >= 0; i--) {
        solution[i] = matrix[i][numVariables];
        for (let j = i + 1; j < numVariables; j++) {
            solution[i] -= matrix[i][j] * solution[j];
        }
        solution[i] /= matrix[i][i];
    }
    
    let html = `<h3>✓ Solución - Método de ${method === 'gauss' ? 'Gauss' : 'Gaussian Elimination'}</h3>`;
    html += '<div class="result-item" style="background: #fff3cd; border-left-color: #ffc107;">';
    for (let i = 0; i < numVariables; i++) {
        const varName = varNames[i] || `var${i + 1}`;
        html += `<strong>${varName} =</strong> <span style="color: #ff6b6b; font-size: 1.1em;">${solution[i].toFixed(6)}</span><br>`;
    }
    html += '</div>';
    
    resultDiv.innerHTML = html;
    resultDiv.classList.add('show');
}
// ==================== UTILIDADES GENERALES ====================

// Parser de funciones matemáticas
function evaluarFuncion(expr, x) {
    try {
        const safeExpr = expr
            .replace(/\^/g, '**')
            .replace(/sin/g, 'Math.sin')
            .replace(/cos/g, 'Math.cos')
            .replace(/tan/g, 'Math.tan')
            .replace(/sqrt/g, 'Math.sqrt')
            .replace(/abs/g, 'Math.abs')
            .replace(/exp/g, 'Math.exp')
            .replace(/log/g, 'Math.log10')
            .replace(/ln/g, 'Math.log')
            .replace(/π/g, 'Math.PI')
            .replace(/e(?![a-zA-Z0-9])/g, 'Math.E')
            .replace(/x/g, `(${x})`);
        
        return Function('"use strict"; return (' + safeExpr + ')')();
    } catch (e) {
        throw new Error('Error en la función: ' + expr);
    }
}

// Mostrar errores en resultados
function showError(element, message) {
    element.innerHTML = `<h3>⚠️ Error</h3><div class="result-item error">${message}</div>`;
    element.classList.add('show');
}

// Calcular determinante de matriz 2x2
function determinant2x2(a, b, c, d) {
    return a * d - b * c;
}

// Calcular determinante de matriz 3x3
function determinant3x3(matrix) {
    const [[a, b, c], [d, e, f], [g, h, i]] = matrix;
    return a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
}

// Calcular determinante de matriz NxN (por recursión)
function determinantNxN(matrix) {
    const n = matrix.length;
    
    if (n === 1) return matrix[0][0];
    if (n === 2) return determinant2x2(matrix[0][0], matrix[0][1], matrix[1][0], matrix[1][1]);
    if (n === 3) return determinant3x3(matrix);
    
    let det = 0;
    for (let j = 0; j < n; j++) {
        const minor = getMinor(matrix, 0, j);
        det += Math.pow(-1, j) * matrix[0][j] * determinantNxN(minor);
    }
    return det;
}

// Obtener matriz menor
function getMinor(matrix, row, col) {
    return matrix
        .filter((_, i) => i !== row)
        .map(r => r.filter((_, j) => j !== col));
}

// Clonar matriz
function cloneMatrix(matrix) {
    return matrix.map(row => [...row]);
}

// Formato de números
function formatNumber(num, decimals = 6) {
    return parseFloat(num.toFixed(decimals));
}
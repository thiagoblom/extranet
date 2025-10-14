
export const escalaGradiente = (min, max, pos = null, format = 'hex', order = 'r2g') => {
    const yellow = [255, 235, 132];
    const red = [248, 105, 107];
    const green = [99, 190, 123];
  
    // Define a ordem das cores (r2g: vermelho -> verde, g2r: verde -> vermelho)
    const startColor = order === 'r2g' ? red : green;
    const endColor = order === 'r2g' ? green : red;
  
    const range = max - min;
    const mid = range / 2;
  
    // Calcula os índices de variação para o gradiente
    const idxCI = yellow.map((value, index) => (value - startColor[index]) / mid);
    const idxCF = yellow.map((value, index) => (value - endColor[index]) / mid);
  
    const colorsHex = {};
    const colorsRgb = {};
    let current = min;
  
    for (let i = 0; i <= range; i++) {
      let color;
  
      if (i < mid) {
        // Gradiente do startColor até amarelo
        color = startColor.map((start, index) => Math.round(start + i * idxCI[index]));
      } else if (i === mid) {
        // Amarelo no meio
        color = yellow;
      } else {
        // Gradiente de amarelo até endColor
        color = yellow.map((start, index) => Math.round(start - (i - mid) * idxCF[index]));
      }
  
      // Formata as cores
      colorsRgb[current] = color;
      colorsHex[current] = `#${color.map(c => c.toString(16).padStart(2, '0')).join('')}`;
      current++;
    }
  
    // Retorna a cor no formato solicitado ou o gradiente completo
    const result = format === 'hex' ? colorsHex : colorsRgb;
    return pos === null ? result : result[pos];
  }
  
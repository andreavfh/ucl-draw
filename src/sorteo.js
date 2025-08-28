import { nombresBombos } from '../index.js';

function sorteoEquipo(equipo, bombos) {
  const rivales = {};
  for (let bombo of nombresBombos) {
    rivales[bombo] = []; 
    if (bombo === equipo.bombo) continue; 

    const posibles = bombos[bombo].filter(
      e => e.pais !== equipo.pais && e.nombre !== equipo.nombre
    );

    const seleccionados = [];
    while (seleccionados.length < 2 && posibles.length > 0) {
      const elegido = posibles[Math.floor(Math.random() * posibles.length)];
      if (!seleccionados.some(r => r.nombre === elegido.nombre)) seleccionados.push(elegido);
    }

    seleccionados.forEach((rival, idx) => {
      rivales[bombo].push({
        nombre: rival.nombre,
        pais: rival.pais,
        abreviacion: rival.abreviacion,
        local: idx % 2 === 0 ? "H" : "A"
      });
    });
  }
  return rivales;
}


export function sorteoCompleto(bombos, nombresBombos) {
    const resultado = {};
    for (let bombo of nombresBombos) {
        for (let equipo of bombos[bombo]) {
            resultado[equipo.nombre] = { bombo: bombo, rivales: sorteoEquipo(equipo,bombos) };
        }
    }
    return resultado;
}

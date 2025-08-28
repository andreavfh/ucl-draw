import fs from 'fs';
import { sorteoCompleto } from './src/sorteo.js';
import { visorTablero } from './src/visor.js';

export const bombos = JSON.parse(fs.readFileSync("bombos.json","utf8"));
export const nombresBombos = ["bombo1","bombo2","bombo3","bombo4"];

(async ()=>{
    while(true){
        const resultado = sorteoCompleto(bombos,nombresBombos);
        await visorTablero(resultado);
    }
})();

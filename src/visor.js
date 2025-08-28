import readline from 'readline';
import { mostrarTablaCompleta } from './tablero.js';
import { nombresBombos, bombos } from '../index.js';

export async function visorTablero(resultado){
    let equipoPos = { bombo:0, equipo:0 };
    let modoLista = true;

    readline.emitKeypressEvents(process.stdin);
    process.stdin.setRawMode(true);

    function mostrarListaEquipos(){
        console.clear();
        console.log(`Bombo ${equipoPos.bombo+1}\n`);
        bombos[nombresBombos[equipoPos.bombo]].forEach((eq,i)=>{
            const selector = i===equipoPos.equipo ? ">" : " ";
            console.log(`${selector} ${eq.abreviacion}`);
        });
        console.log("\n←/→ cambiar bombo, ↑/↓ seleccionar equipo, Enter: ver rivales, F: tabla completa, Ctrl+C: salir");
    }

    function mostrarRivalesEquipo(eq, resultado) {
    console.clear();
    console.log(`=== Rivales de ${eq.abreviacion} ===\n`);

    nombresBombos.forEach((b, i) => {
        const rivales = resultado[eq.nombre].rivales[b] || [];
        const H = (rivales.find(r => r.local === "H")?.abreviacion || "---").padEnd(3, " ");
        const A = (rivales.find(r => r.local === "A")?.abreviacion || "---").padEnd(3, " ");
        console.log(`Pot ${i + 1}: H: ${H} | A: ${A}`);
    });

    console.log("\nEspacio: volver a lista");
    }

    mostrarListaEquipos();

    return new Promise(resolve=>{
        const keypressHandler = (str,key)=>{
            if(modoLista){
                if(key.name==="right" && equipoPos.bombo < nombresBombos.length-1) { equipoPos.bombo++; equipoPos.equipo=0; }
                else if(key.name==="left" && equipoPos.bombo>0) { equipoPos.bombo--; equipoPos.equipo=0; }
                else if(key.name==="up" && equipoPos.equipo>0) equipoPos.equipo--;
                else if(key.name==="down" && equipoPos.equipo<bombos[nombresBombos[equipoPos.bombo]].length-1) equipoPos.equipo++;
                else if(key.name==="f") { 
                    mostrarTablaCompleta(resultado,equipoPos.bombo); 
                    modoLista=false; 
                    return; 
                }
                else if(key.name==="return"){ 
                    const bomboKey = nombresBombos[equipoPos.bombo];
                    const eq = bombos[bomboKey][equipoPos.equipo]; 
                    mostrarRivalesEquipo(eq, resultado);
                    modoLista=false;
                    return;
                }
            } else {
                if(key.name==="space"){ 
                    modoLista=true;
                    mostrarListaEquipos();
                    return;
                }
            }

            if(key.ctrl && key.name==="c") process.exit();
            if(modoLista) mostrarListaEquipos();
        };
        process.stdin.on('keypress', keypressHandler);
    });
}

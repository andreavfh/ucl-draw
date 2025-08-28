import { centerText } from './utils.js';
import { nombresBombos, bombos } from '../index.js';

export function mostrarTablaCompleta(resultado, bomboIndex){
    console.clear();

    // Ancho de columnas
    const anchoEquipo = Math.max(...bombos[nombresBombos[bomboIndex]].map(e=>e.abreviacion.length),6) + 2;
    const anchoPot = 14;

    // Header
    let header = "Equipo".padEnd(anchoEquipo)+"|";
    nombresBombos.forEach(b => {
        header += centerText(`Pot ${b.split("bombo")[1]}`, anchoPot) + "|";
    });
    console.log(header);
    console.log("-".repeat(anchoEquipo + (anchoPot+1)*nombresBombos.length));

    // Subheader H|A
    let subheader = " ".repeat(anchoEquipo)+"|";
    nombresBombos.forEach(()=>{
        subheader += centerText("H|A", anchoPot) + "|";
    });
    console.log(subheader);
    console.log("-".repeat(anchoEquipo + (anchoPot+1)*nombresBombos.length));

    // Filas
    bombos[nombresBombos[bomboIndex]].forEach(eq=>{
        let fila = eq.abreviacion.padEnd(anchoEquipo)+"|";

        nombresBombos.forEach(bName=>{
            const rivales = resultado[eq.nombre].rivales[bName] || [];
            const H = rivales.find(r=>r.local==="H")?.abreviacion.padEnd(3," ") || "   ";
            const A = rivales.find(r=>r.local==="A")?.abreviacion.padEnd(3," ") || "   ";
            const contenido = H + "|" + A;
            const padding = Math.floor((anchoPot - contenido.length)/2);
            fila += " ".repeat(padding) + contenido + " ".repeat(anchoPot - contenido.length - padding) + "|";
        });

        console.log(fila);
    });

    console.log("\nEspacio: volver a lista, Ctrl+C: salir, ←/→ cambiar bombo, ↑/↓ seleccionar equipo");
}

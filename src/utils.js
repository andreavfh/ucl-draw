export function centerText(text, width) {
    const pad = Math.floor((width - text.length) / 2);
    return " ".repeat(pad) + text + " ".repeat(width - text.length - pad);
}
export function padText(text, width) {
    return text.padEnd(width," ");
}

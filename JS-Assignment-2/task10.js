let start = Number(prompt("Enter the start number:"));
let end = Number(prompt("Enter the end number:"));

if (start <= end) {
    for (let i = start; i <= end; i++) {
        console.log(i);
    }
} else {
    for (let i = start; i >= end; i--) {
        console.log(i);
    }
}
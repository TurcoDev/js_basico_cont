

// repaso clase anterior
let numero = 10;
document.write("El número es: " + numero);
// alert("El número es: " + numero);

// utilizacion de console.log
console.log("El número es: " + numero);
let numeroIngresado = prompt("Ingrese un numero");
console.log("El número ingresado es: " + numeroIngresado);


// Conversión de string a number
let numeroConvertido = Number(numeroIngresado)
let suma = numero + numeroConvertido;
console.log("La suma es: " + suma);


// let tamanioFuente = "32px";
let tamanioFuente = prompt("Ingrese tamaño de fuente");
document.body.style.backgroundColor = "lightblue";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.fontSize = tamanioFuente;

// condicionales (if / else)
if (numeroConvertido > 10) {
  console.log("El número ingresado es mayor que 10");
} else {
  console.log("El número ingresado es menor o igual que 10");
}

console.log("Fin de las sentencias");

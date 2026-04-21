let mem = null;
let ope = null;

const cogePantalla = () => {
  return document.getElementById("pantalla");
};

const setpantalla = (valor) => {
  cogePantalla().value = valor;
};

const validar = () => {
  let numero = parseFloat(cogePantalla().value);

  if (isNaN(numero)) {
    setpantalla("Error");
    return null;
  }

  return numero;
};

//Info 
const rellenar_info = (num) => {
  let texto = document.getElementById("info");
  if (num < 100) {
    texto.textContent = "Info: El resultado es menor que 100";
  } else if (num >= 100 && num <= 200) {
    texto.textContent = "Info: El resultado está entre 100 y 200";
  } else {
    texto.textContent = "Info: El resultado es superior a 200";
  }
};

//Operaciones unitarias
const sq = () => {
  let n = validar();
  if (n === null) return;
  let r = n * n;
  setpantalla(r);
  rellenar_info(r);
};

const absfunc = () => {
  let n = validar();
  if (n === null) return;
  let r = Math.abs(n);
  setpantalla(r);
  rellenar_info(r);
};

const sqr = () => {
  let n = validar();
  if (n === null) return;
  let r = Math.sqrt(n);
  setpantalla(r);
  rellenar_info(r);
};

const fact = () => {
  let n = validar();
  if (n === null) return;
  if (n < 0 || n % 1 !== 0) {
    setpantalla("Error");
    return;
  }
  let r = 1;
  for (let i = 1; i <= n; i++) {
    r = r * i;
  }
  setpantalla(r);
  rellenar_info(r);
};

//Operaciones encadenadas
const binaria = (op) => {
  let n = validar();
  if (n === null) return;

  if (ope === null) {
    mem = n;
    ope = op;
    setpantalla(""); //Limpiar pantalla para siguiente numero
  } else {
    let res;
    if (ope === "+") res = mem + n;
    if (ope === "-") res = mem - n;
    if (ope === "*") res = mem * n;
    if (ope === "/") res = mem / n;
    mem = res;
    ope = op;
    setpantalla("");
    rellenar_info(res);
  }
};

//Operaciones binarias
const add = () => { binaria("+"); };
const sub = () => { binaria("-"); };
const mul = () => { binaria("*"); };
const div = () => { binaria("/"); };

//Signo =
const eq = () => {
  if (ope === null) return; //Si pulsamos repetidamente, no hace nada
  let n = validar();
  if (n === null) return;
  let res;
  if (ope === "+") res = mem + n;
  if (ope === "-") res = mem - n;
  if (ope === "*") res = mem * n;
  if (ope === "/") res = mem / n;
  setpantalla(res);
  rellenar_info(res);
  mem = null;
  ope = null;
};

//Limpieza
const clearScreen = () => {
  setpantalla(0);
};

const clearAll = () => {
  setpantalla(0);
  mem = null;
  ope = null;
};


document.getElementById("cuadrado").addEventListener("click", sq);
document.getElementById("abs").addEventListener("click", absfunc);
document.getElementById("raiz").addEventListener("click", sqr);
document.getElementById("factorial").addEventListener("click", fact);
document.getElementById("suma").addEventListener("click", add);
document.getElementById("resta").addEventListener("click", sub);
document.getElementById("multiplicacion").addEventListener("click", mul);
document.getElementById("division").addEventListener("click", div);
document.getElementById("igual").addEventListener("click", eq);
document.getElementById("clearScreen").addEventListener("click", clearScreen);
document.getElementById("clearAll").addEventListener("click", clearAll);
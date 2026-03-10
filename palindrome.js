function isPolindrome(numero) {
  let inverso = 0;
  let original = numero;
  while (numero > 0) {
    resultado = numero % 10;
    numero = numero - resultado;
    numero = numero / 10;
    inverso = inverso * 10 + resultado;
  }
  if (inverso === original) {
    return true;
  } else {
    return false;
  }
  console.log(inverso);
}
isPolindrome(22);

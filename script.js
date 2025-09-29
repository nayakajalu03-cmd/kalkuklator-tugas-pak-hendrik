function hitung(operator) {
  let angka1 = parseFloat(document.getElementById("angka1").value);
  let angka2 = parseFloat(document.getElementById("angka2").value);
  let hasil = 0;

  if (isNaN(angka1) || isNaN(angka2)) {
    hasil = "Masukkan angka!";
  } else {
    switch (operator) {
      case "+":
        hasil = angka1 + angka2;
        break;
      case "-":
        hasil = angka1 - angka2;
        break;
      case "*":
        hasil = angka1 * angka2;
        break;
      case "/":
        hasil =
          angka2 !== 0 ? (angka1 / angka2).toFixed(2) : "Tidak bisa dibagi 0";
        break;
    }
  }

  document.getElementById("hasil").innerText = hasil;
}

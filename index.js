//grade system
let degree = prompt("Enter your degree");
degree = Number(degree); // convert input to number

switch (true) {
  case degree >= 0 && degree < 50:
    document.writeln("Grade F");
    break;
  case degree >= 50 && degree < 65:
    document.writeln("Grade D");
    break;
  case degree >= 65 && degree < 75:
    document.writeln("Grade C");
    break;
  case degree >= 75 && degree < 85:
    document.writeln("Grade B");
    break;
  case degree >= 85 && degree <= 100:
    document.writeln("Grade A");
    break;
  default:
    document.writeln("Somting Wrong");
}

let riktigTall = Math.floor(Math.random() * 101); 
let antallGjetninger = 0;

function gjetTallet() {

  let gjett = Number(document.getElementById("tallInput").value);
  antallGjetninger++;

  if (gjett === riktigTall) {

    document.getElementById("melding").textContent =
      "Riktig! Du brukte " + antallGjetninger + " gjetninger.";

    if (confirm("Vil du spille igjen?")) {
      location.reload();
    } else {
      window.close();
    }

  } else if (gjett < riktigTall) {

    document.getElementById("melding").textContent = "Tallet er for lavt!";

  } else {

    document.getElementById("melding").textContent = "Tallet er for høyt!";
  }

  document.getElementById("antallGjetninger").textContent =
    "Antall gjetninger: " + antallGjetninger;

  document.getElementById("tallInput").value = "";
}
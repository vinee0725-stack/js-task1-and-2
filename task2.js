async function runTask(...species) {
  try {
    const output = document.getElementById("output");
    output.textContent = "Fetching data... please wait.";

    let allCharacters = [];
    let page = 1;
    let more = true;

    while (more) {
      const response = await fetch(`https://rickandmortyapi.com/api/character?page=${page}`);
      const data = await response.json();
      allCharacters = allCharacters.concat(data.results);

      if (data.info.next) {
        page++;
      } else {
        more = false;
      }
    }


    const speciesList = ["Human", "Alien"]; 
    const filtered = allCharacters.filter(character =>
      speciesList.includes(character.species)
    );


    const total = filtered.reduce(count => count + 1, 0);

    let html = `<h2>Filtered Characters (${speciesList.join(", ")}):</h2>`;

    filtered.slice(0,5).map((character, index) => {
      const { name, species, status, gender } = character; 
      html += `${index + 1}. ${name} — (${species}, ${status}, ${gender})<br>`;
    });

    html += `<br><strong>Total Characters Found: ${total}</strong>`;

    output.innerHTML = html;

  } catch (error) {
    console.error("Error:", error);
    document.getElementById("output").textContent = "Error fetching data.";
  }
}

async function runTask(){
    try{
        const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=10');
        const data = await res.json();
        
        let output = document.getElementById("output");
        let result = data.results.map(s => (s.name).toUpperCase())

        let chars = result.reduce((sum, str) => {
            return sum += str.length;
        }, 0);

        output.innerHTML = `<h4>Pokémon Names (Uppercase):</h4> <br> ${result}<br> <br> <h4>Total Characters: </h4>${chars}`;
        }
    catch (error){
        let output = document.getElementById("output");
        output.textContent = error;
    }
}
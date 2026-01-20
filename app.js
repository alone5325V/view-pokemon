async function fetchData() {
    try{
        const pokemonName = document.querySelector("#input-el").value.toLowerCase()
        const imgEl = document.querySelector("#pokemonSprite")

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)

        if(!response.ok){
            throw new Error("Could not fetch resource")
        }

        const data = await response.json()
        const pokemonSprite = data.sprites.front_default

        imgEl.src = pokemonSprite
        imgEl.style.display = "block"
    }
    catch(err){
        console.error(err)
    }
}
function typeIcon(response) {
    if (response.sprites['generation-ix']['scarlet-violet']?.name_icon) {
        return response.sprites['generation-ix']['scarlet-violet']?.name_icon;
    }

    console.log(response);

    return null;
}

fetch('https://pokeapi.co/api/v2/pokemon?limit=50').then(async (res) => {
    let data = await res.json();

    data.results.forEach(async pokemon => {
        pokemon = await (await fetch(pokemon.url)).json()

        let type = await (await fetch(pokemon.types[0].type.url)).json()

        let body = `<div class="bg-gray-200 rounded p-2 text-xs flex flex-col">
            <header class="flex items-center space-x-3">
                <span class="text-xl font-bold flex-grow">${pokemon.name}</span>
                <span class="text-sm text-gray-600">${pokemon.base_experience} HP</span>
                <img class="w-20" src="${typeIcon(type)}" />
            </header>
            <figure class="relative flex justify-center">
                <img class="rounded h-[300px] object-cover" src="${pokemon.sprites.other.home.front_default}" />
            </figure>
        </div>`;


        const pokemonEl = document.createElement('article');
        pokemonEl.innerHTML = body;

        document.querySelector('#pokemon-container').appendChild(pokemonEl);
    })
});
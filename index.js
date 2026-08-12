const inputPokemon = document.querySelector("#pokemon-input");
const tombolSearch = document.querySelector("#search-button");

function ambilDataPokemon(namaPokemon){

    fetch(`https://pokeapi.co/api/v2/pokemon/${namaPokemon}`)
        .then(function(response){

            if (!response.ok) {
                throw new Error("Pokémon tidak ditemukan");
            }

            return response.json();
        })
        .then(function(data){

            const container = document.querySelector("#pokemon-container");
            const welcome = document.querySelector("#welcome");

            // Hilangkan Pikachu awal
            welcome.style.display = "none";

            // Membuat HTML untuk type
            let typeHTML = "";

            data.types.forEach(function(type){

                typeHTML += `
                    <span class="type">
                        ${type.type.name}
                    </span>
                `;

            });

            // Membuat HTML untuk stats
            let statsHTML = "";

            data.stats.forEach(function(stat){

                const persentase = (stat.base_stat / 255) * 100;

                statsHTML += `
                    <div class="stat">

                        <span>
                            ${stat.stat.name}
                        </span>

                        <div class="stat-bar">
                            <div 
                                class="stat-fill"
                                style="width: ${persentase}%"
                            ></div>
                        </div>

                        <strong>
                            ${stat.base_stat}
                        </strong>

                    </div>
                `;

            });

            // Menampilkan card Pokémon
            container.innerHTML = `

                <div class="pokemon-card">

                    <img
                        src="${data.sprites.front_default}"
                        alt="${data.name}"
                        class="pokemon-image"
                    >

                    <h2>
                        ${data.name}
                    </h2>

                    <p class="pokemon-id">
                        #${String(data.id).padStart(3, "0")}
                    </p>

                    <div class="types">
                        ${typeHTML}
                    </div>

                    <div class="info">

                        <p>
                            <span>Height</span>
                            <strong>${data.height / 10} m</strong>
                        </p>

                        <p>
                            <span>Weight</span>
                            <strong>${data.weight / 10} kg</strong>
                        </p>

                    </div>

                    <h3>
                        Base Stats
                    </h3>

                    <div class="stats">
                        ${statsHTML}
                    </div>

                </div>

            `;
        })
        .catch(function(error){

            const container = document.querySelector("#pokemon-container");
            const welcome = document.querySelector("#welcome");

            welcome.style.display = "none";

            container.innerHTML = `
                <div class="error">
                    ${error.message}
                </div>
            `;

        });
}


tombolSearch.addEventListener("click", function(){

    const namaPokemon = inputPokemon.value.toLowerCase().trim();

    if (namaPokemon === "") {
        return;
    }

    ambilDataPokemon(namaPokemon);

});
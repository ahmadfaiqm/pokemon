const inputPokemon = document.querySelector("#pokemon-input");
const tombolSearch = document.querySelector("#search-button");

const pokemonContainer = document.querySelector("#pokemon-container");
const typeContainer = document.querySelector("#type-container");

const welcome = document.querySelector("#welcome");
const loading = document.querySelector("#loading");

const pagination = document.querySelector("#pagination");
const tombolPrevious = document.querySelector("#previous-button");
const tombolNext = document.querySelector("#next-button");
const nomorPage = document.querySelector("#page-number");


// ==============================
// VARIABLE SEARCH TYPE
// ==============================

let daftarPokemonType = [];
let halamanSekarang = 0;

const pokemonPerPage = 8;


// Menyimpan type yang sedang dicari
let typeAktif = "";


// ==============================
// FUNCTION CARI POKEMON / TYPE
// ==============================

function cariPokemon(pencarian) {

    tampilkanLoading();

    pokemonContainer.innerHTML = "";
    typeContainer.innerHTML = "";

    pagination.style.display = "none";


    // Coba cari sebagai Pokémon

    fetch(`https://pokeapi.co/api/v2/pokemon/${pencarian}`)

        .then(function(response) {

            if (response.ok) {

                return response.json();

            }


            // Kalau bukan Pokémon,
            // coba cari sebagai type

            return fetch(`https://pokeapi.co/api/v2/type/${pencarian}`)

                .then(function(responseType) {

                    if (!responseType.ok) {

                        throw new Error(
                            "Pokémon atau type tidak ditemukan"
                        );

                    }

                    return responseType.json();

                })

                .then(function(dataType) {

                    welcome.style.display = "none";

                    pokemonContainer.innerHTML = "";

                    daftarPokemonType = dataType.pokemon;

                    halamanSekarang = 0;

                    // Simpan type yang sedang dicari
                    typeAktif = pencarian;


                    return tampilkanPokemonByType();

                });

        })

        .then(function(data) {

            // Kalau hasilnya Pokémon

            if (data && data.id) {

                welcome.style.display = "none";

                typeContainer.innerHTML = "";

                pagination.style.display = "none";

                tampilkanPokemon(data);

            }

        })

        .catch(function(error) {

            welcome.style.display = "none";

            pokemonContainer.innerHTML = `
                <div class="error">
                    ${error.message}
                </div>
            `;

            typeContainer.innerHTML = "";

            pagination.style.display = "none";

        })

        .finally(function() {

            sembunyikanLoading();

        });

}


// ==============================
// FUNCTION MENAMPILKAN POKEMON
// ==============================

function tampilkanPokemon(data) {

    pokemonContainer.innerHTML = "";


    // ==========================
    // TYPE
    // ==========================

    let typeHTML = "";

    data.types.forEach(function(type) {

        typeHTML += `
            <span class="type">
                ${type.type.name}
            </span>
        `;

    });


    // ==========================
    // STATS
    // ==========================

    let statsHTML = "";

    data.stats.forEach(function(stat) {

        const persentase =
            (stat.base_stat / 255) * 100;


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


    // ==========================
    // CARD POKEMON
    // ==========================

    pokemonContainer.innerHTML = `

        <div class="pokemon-card">

            <button class="back-type-button" onclick="kembaliKeType()">
                ← Back
            </button>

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

                    <span>
                        Height
                    </span>

                    <strong>
                        ${data.height / 10} m
                    </strong>

                </p>


                <p>

                    <span>
                        Weight
                    </span>

                    <strong>
                        ${data.weight / 10} kg
                    </strong>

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
}


// ==============================
// FUNCTION AMBIL DETAIL POKEMON
// ==============================

function ambilDetailPokemon(namaPokemon) {

    tampilkanLoading();

    pokemonContainer.innerHTML = "";
    typeContainer.innerHTML = "";

    pagination.style.display = "none";


    fetch(`https://pokeapi.co/api/v2/pokemon/${namaPokemon}`)

        .then(function(response) {

            if (!response.ok) {

                throw new Error(
                    "Data Pokémon tidak ditemukan"
                );

            }

            return response.json();

        })

        .then(function(data) {

            welcome.style.display = "none";

            tampilkanPokemon(data);

        })

        .catch(function(error) {

            pokemonContainer.innerHTML = `
                <div class="error">
                    ${error.message}
                </div>
            `;

        })

        .finally(function() {

            sembunyikanLoading();

        });

}

function kembaliKeType() {

    tampilkanLoading();

    pokemonContainer.innerHTML = "";

    tampilkanPokemonByType()

        .finally(function() {

            sembunyikanLoading();

        });

}

// ==============================
// MENAMPILKAN POKEMON BERDASARKAN TYPE
// ==============================

function tampilkanPokemonByType() {

    typeContainer.innerHTML = "";


    const mulai =
        halamanSekarang * pokemonPerPage;


    const selesai =
        mulai + pokemonPerPage;


    const pokemonSekarang =
        daftarPokemonType.slice(
            mulai,
            selesai
        );


    // ==========================
    // FETCH DETAIL POKEMON
    // ==========================

    const daftarDetailPokemon =
        pokemonSekarang.map(function(pokemon) {

            return fetch(pokemon.pokemon.url)

                .then(function(response) {

                    if (!response.ok) {

                        throw new Error(
                            "Gagal mengambil data Pokémon"
                        );

                    }

                    return response.json();

                });

        });


    // ==========================
    // TUNGGU SEMUA DATA
    // ==========================

    return Promise.all(daftarDetailPokemon)

        .then(function(dataPokemon) {

            let cardsHTML = "";


            dataPokemon.forEach(function(data) {

                let typeHTML = "";


                data.types.forEach(function(type) {

                    typeHTML += `
                        <span class="type">
                            ${type.type.name}
                        </span>
                    `;

                });


                // ==========================
                // CARD POKEMON TYPE
                // ==========================

                cardsHTML += `

                    <div
                        class="type-pokemon-card"
                        onclick="ambilDetailPokemon('${data.name}')"
                    >

                        <img
                            src="${data.sprites.front_default}"
                            alt="${data.name}"
                        >


                        <h3>
                            ${data.name}
                        </h3>


                        <p>
                            #${String(data.id).padStart(3, "0")}
                        </p>


                        <div class="types">
                            ${typeHTML}
                        </div>

                    </div>

                `;

            });


            // ==========================
            // HASIL TYPE
            // ==========================

            typeContainer.innerHTML = `

                <div class="type-result">

                    <h2>
                        Pokémon Type:
                        <span>
                            ${typeAktif}
                        </span>
                    </h2>


                    <div class="type-grid">

                        ${cardsHTML}

                    </div>

                </div>

            `;


            // Tampilkan daftar type
            typeContainer.style.display = "block";

            // Sembunyikan detail Pokémon
            pokemonContainer.innerHTML = "";

            updatePagination();

        });

}


// ==============================
// PAGINATION
// ==============================

function updatePagination() {

    const totalHalaman =
        Math.ceil(
            daftarPokemonType.length /
            pokemonPerPage
        );


    nomorPage.textContent =
        `Page ${halamanSekarang + 1} / ${totalHalaman}`;


    pagination.style.display = "flex";


    // PREVIOUS

    if (halamanSekarang === 0) {

        tombolPrevious.disabled = true;

    } else {

        tombolPrevious.disabled = false;

    }


    // NEXT

    if (
        halamanSekarang >=
        totalHalaman - 1
    ) {

        tombolNext.disabled = true;

    } else {

        tombolNext.disabled = false;

    }

}


// ==============================
// NEXT
// ==============================

tombolNext.addEventListener("click", function() {

    const totalHalaman =
        Math.ceil(
            daftarPokemonType.length /
            pokemonPerPage
        );


    if (
        halamanSekarang <
        totalHalaman - 1
    ) {

        halamanSekarang++;

        tampilkanLoading();


        tampilkanPokemonByType()

            .finally(function() {

                sembunyikanLoading();

            });

    }

});


// ==============================
// PREVIOUS
// ==============================

tombolPrevious.addEventListener("click", function() {

    if (halamanSekarang > 0) {

        halamanSekarang--;

        tampilkanLoading();


        tampilkanPokemonByType()

            .finally(function() {

                sembunyikanLoading();

            });

    }

});


// ==============================
// SEARCH BUTTON
// ==============================

tombolSearch.addEventListener("click", function() {

    const pencarian =
        inputPokemon.value
        .toLowerCase()
        .trim();


    if (pencarian === "") {

        return;

    }


    cariPokemon(pencarian);

});


// ==============================
// ENTER UNTUK SEARCH
// ==============================

inputPokemon.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            tombolSearch.click();

        }

    }
);


// ==============================
// LOADING
// ==============================

function tampilkanLoading() {

    loading.style.display = "flex";

}


function sembunyikanLoading() {

    loading.style.display = "none";

}
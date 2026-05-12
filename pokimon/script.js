const API_BASE = "https://pokeapi.co/api/v2/pokemon";
const FALLBACK_IDS = [1, 4, 7, 25, 39, 52, 54, 94];

const profile = document.querySelector("#pokemonProfile");
const grid = document.querySelector("#pokemonGrid");
const statusDot = document.querySelector("#statusDot");
const statusText = document.querySelector("#statusText");
const form = document.querySelector("#searchForm");
const searchInput = document.querySelector("#pokemonSearch");
const randomButton = document.querySelector("#randomButton");
const cardTemplate = document.querySelector("#pokemonCardTemplate");

const normalizeName = (value) => value.trim().toLowerCase().replace(/\s+/g, "-");

const formatName = (value) => value.replace(/-/g, " ");

const formatPokemonNumber = (id) => `#${String(id).padStart(3, "0")}`;

const setStatus = (message, state = "loading") => {
  statusText.textContent = message;
  statusDot.className = `status-dot ${state === "online" ? "online" : ""} ${
    state === "error" ? "error" : ""
  }`;
};

const getSprite = (pokemon) =>
  pokemon.sprites.other["official-artwork"].front_default ||
  pokemon.sprites.front_default ||
  "";

const fetchPokemon = async (query) => {
  const response = await fetch(`${API_BASE}/${query}`);

  if (!response.ok) {
    throw new Error("No se encontro ese Pokemon en PokeAPI.");
  }

  return response.json();
};

const renderProfile = (pokemon) => {
  const types = pokemon.types.map(({ type }) => type.name);
  const abilities = pokemon.abilities.map(({ ability }) => ability.name);
  const stats = pokemon.stats.map(({ base_stat: value, stat }) => ({
    label: stat.name.replace("special-", "sp. "),
    value
  }));

  profile.innerHTML = `
    <div class="profile-top">
      <div class="sprite-stage">
        <img src="${getSprite(pokemon)}" alt="${formatName(pokemon.name)}" />
      </div>
      <div>
        <span class="pokemon-id">${formatPokemonNumber(pokemon.id)}</span>
        <h2 class="pokemon-name">${formatName(pokemon.name)}</h2>
        <div class="type-list">
          ${types.map((type) => `<span class="pill type">${type}</span>`).join("")}
        </div>
        <div class="ability-list" aria-label="Habilidades">
          ${abilities.map((ability) => `<span class="pill">${formatName(ability)}</span>`).join("")}
        </div>
      </div>
    </div>

    <div class="details-row">
      <div class="metric">
        <span>Altura</span>
        <strong>${(pokemon.height / 10).toFixed(1)} m</strong>
      </div>
      <div class="metric">
        <span>Peso</span>
        <strong>${(pokemon.weight / 10).toFixed(1)} kg</strong>
      </div>
      <div class="metric">
        <span>Experiencia</span>
        <strong>${pokemon.base_experience ?? "N/A"}</strong>
      </div>
    </div>

    <div class="stats-list">
      ${stats
        .map(
          (stat) => `
          <div class="stat-row">
            <span class="stat-label">${stat.label}</span>
            <span class="stat-track">
              <span class="stat-fill" style="width: ${Math.min(stat.value, 160) / 1.6}%"></span>
            </span>
            <span class="stat-value">${stat.value}</span>
          </div>
        `
        )
        .join("")}
    </div>
  `;
};

const renderGrid = (pokemonList) => {
  grid.innerHTML = "";

  pokemonList.forEach((pokemon) => {
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    const sprite = card.querySelector("img");

    sprite.src = getSprite(pokemon);
    sprite.alt = formatName(pokemon.name);
    card.querySelector(".pokemon-number").textContent = formatPokemonNumber(pokemon.id);
    card.querySelector("strong").textContent = formatName(pokemon.name);
    card.querySelector(".pokemon-types").textContent = pokemon.types
      .map(({ type }) => type.name)
      .join(" / ");
    card.addEventListener("click", () => {
      renderProfile(pokemon);
      searchInput.value = pokemon.name;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    grid.appendChild(card);
  });
};

const renderError = (message) => {
  profile.innerHTML = `<p class="error-message">${message}</p>`;
};

const loadPokemon = async (query) => {
  const safeQuery = normalizeName(query);

  if (!safeQuery) {
    renderError("Escribe un nombre o numero para buscar.");
    return;
  }

  setStatus("Consultando PokeAPI...", "loading");

  try {
    const pokemon = await fetchPokemon(safeQuery);
    renderProfile(pokemon);
    setStatus(`Datos reales recibidos de PokeAPI para ${formatName(pokemon.name)}.`, "online");
  } catch (error) {
    renderError(error.message);
    setStatus("No se pudieron cargar datos desde PokeAPI.", "error");
  }
};

const loadStarterGrid = async () => {
  setStatus("Cargando datos reales desde PokeAPI...", "loading");

  try {
    const pokemonList = await Promise.all(FALLBACK_IDS.map((id) => fetchPokemon(id)));
    renderGrid(pokemonList);
    renderProfile(pokemonList[3]);
    searchInput.value = pokemonList[3].name;
    setStatus("Conexion activa: datos reales de PokeAPI en pantalla.", "online");
  } catch (error) {
    renderError("No se pudo conectar con PokeAPI. Revisa tu conexion e intenta de nuevo.");
    setStatus("Error de conexion con PokeAPI.", "error");
  }
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  loadPokemon(searchInput.value);
});

randomButton.addEventListener("click", () => {
  const randomId = Math.floor(Math.random() * 1025) + 1;
  searchInput.value = randomId;
  loadPokemon(randomId);
});

loadStarterGrid();

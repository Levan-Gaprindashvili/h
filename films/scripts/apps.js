const container = document.getElementById("character-list");
const loadCharacters = async () => {
  try {
    const response = await fetch("https://rickandmortyapi.com/api/character");
    const data = await response.json();
    const characters = data.results;
    console.log(data);

    characters.forEach((character) => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `        
        <img
          src="${character.image}"
          alt="${character.name} image"
        />
        <h3>${character.name}</h3>
        <button id="btn-${character.id}">View Details</button>`;
      container.appendChild(card);

      const button = document.getElementById(`btn-${character.id}`);
      button.addEventListener("click", () => {
        window.location.href = "details.html";
      });
    });
  } catch (error) {
    console.error(error);
  }
};
loadCharacters();

const searchBar = document.getElementById('search-bar');
const searchBtn = document.getElementById('search-btn');
const micBtn = document.getElementById('mic-btn');
const tagsContainer = document.getElementById('tags-container');
const proceedBtn = document.getElementById('proceed-btn');
const recipesContainer = document.getElementById('recipes-container');

let ingredients = [];
let recipes = [];

async function loadRecipes() {
    try {
        const response = await fetch('recipes.json');
        recipes = await response.json();
        console.log('Loaded recipes:', recipes);
    } catch (error) {
        console.error('Error loading recipes:', error);
    }
}

// Call the loadRecipes function on page load
loadRecipes();

function addIngredient() {
    const searchString = searchBar.value.trim();
    if (searchString && !ingredients.includes(searchString)) {
        ingredients.push(searchString);
        addTag(searchString);
        searchBar.value = '';
        updateProceedButton();
    }
}

function addTag(ingredient) {
    const tag = document.createElement('div');
    tag.classList.add('tag');
    tag.innerHTML = `${ingredient} <i class="fas fa-times"></i>`;
    tagsContainer.appendChild(tag);

    tag.querySelector('i').addEventListener('click', () => {
        removeTag(ingredient, tag);
    });
}

function removeTag(ingredient, tagElement) {
    ingredients = ingredients.filter(item => item !== ingredient);
    tagElement.remove();
    updateProceedButton();
}

function updateProceedButton() {
    if (ingredients.length >= 3) {
        proceedBtn.classList.add('enabled');
        proceedBtn.removeAttribute('disabled');
    } else {
        proceedBtn.classList.remove('enabled');
        proceedBtn.setAttribute('disabled', true);
    }
}

function displayRecipes() {
    recipesContainer.innerHTML = '';

    const matchedRecipes = recipes.filter(recipe => {
        const recipeIngredients = recipe.ingredients.toLowerCase().split(',').map(i => i.trim());
        return ingredients.every(ingredient => recipeIngredients.includes(ingredient.toLowerCase()));
    });

    if (matchedRecipes.length > 0) {
        matchedRecipes.forEach(recipe => {
            const recipeElement = document.createElement('div');
            recipeElement.classList.add('recipe');
            recipeElement.innerHTML = `
                <h3>${recipe.title}</h3>
                <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
                <p><strong>Directions:</strong> ${recipe.dierections}</p>
                <p><strong>Prep Time:</strong> ${recipe.prep_time} mins</p>
                <p><strong>Cook Time:</strong> ${recipe.cook_time} mins</p>
                <p><strong>Flavor Profile:</strong> ${recipe.flavor_profile}</p>
                <p><strong>Course:</strong> ${recipe.course}</p>
                <p><strong>State:</strong> ${recipe.state}</p>
                <p><strong>Region:</strong> ${recipe.region}</p>
            `;
            recipesContainer.appendChild(recipeElement);
        });
    } else {
        recipesContainer.innerHTML = '<p>No recipes found matching these ingredients.</p>';
    }
    document.body.classList.add('overlay-active');
}

// Event listeners
proceedBtn.addEventListener('click', displayRecipes);
searchBtn.addEventListener('click', addIngredient);
searchBar.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addIngredient();
    }
});
micBtn.addEventListener('click', () => {
    if (!('webkitSpeechRecognition' in window)) {
        alert("Your browser does not support speech recognition.");
        return;
    }

    const recognition = new webkitSpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
        const speechResult = event.results[0][0].transcript;
        searchBar.value = speechResult;
        addIngredient();
    };

    recognition.onerror = (event) => {
        console.error("Speech recognition error", event.error);
    };

    recognition.start();
});
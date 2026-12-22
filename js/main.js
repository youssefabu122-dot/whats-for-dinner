var recipes = [
  {
    id: 1,

    name: "Margherita Pizza",

    description:
      "Classic Italian pizza with fresh mozzarella and basil",

    image: "images/anna-pelzer-IGfIGP5ONV0-unsplash.jpg",

    rating: 4.9,

    reviews: 512,

    difficulty: "Intermediate",

    kitchen: "Italian",

    prepTime: 90,

    cookTime: 12,

    servings: 2,

    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt to taste",
      "Black pepper to taste",
      "Parmesan cheese for topping"
    ],

    instructions: [
      "Preheat the oven to 250°C and place a baking tray inside.",
      "Roll the pizza dough into a thin circle.",
      "Spread the crushed tomatoes over the dough.",
      "Add the minced garlic and fresh mozzarella.",
      "Bake until the crust becomes golden and crispy.",
      "Add fresh basil and olive oil before serving."
    ],

    nutrition: {
      calories: "620 kcal",
      protein: "24g",
      carbohydrates: "76g",
      fat: "22g",
      fiber: "4g",
      sodium: "890mg"
    },

    chefTips: [
      "Use fresh mozzarella for the best flavor.",
      "Remove excess moisture from the mozzarella.",
      "Heat the baking tray before adding the pizza.",
      "Add the fresh basil after baking."
    ]
  },

  {
    id: 2,

    name: "Egyptian Koshari",

    description:
      "Traditional Egyptian dish with rice, lentils, pasta and tomato sauce",

    image: "images/anh-nguyen-kcA-c3f_3FE-unsplash.jpg",

    rating: 4.8,

    reviews: 430,

    difficulty: "Intermediate",

    kitchen: "Egyptian",

    prepTime: 30,

    cookTime: 45,

    servings: 4,

    ingredients: [
      "1 cup white rice",
      "1 cup brown lentils",
      "1 cup small pasta",
      "1 cup cooked chickpeas",
      "2 large onions",
      "2 cups tomato sauce",
      "3 cloves garlic",
      "2 tablespoons vinegar",
      "Salt and cumin to taste"
    ],

    instructions: [
      "Cook the lentils until they become tender.",
      "Cook the rice in a separate pot.",
      "Cook the pasta according to the package instructions.",
      "Fry the onions until golden and crispy.",
      "Prepare the tomato sauce with garlic and vinegar.",
      "Place everything together and add the sauce and onions."
    ],

    nutrition: {
      calories: "520 kcal",
      protein: "18g",
      carbohydrates: "92g",
      fat: "9g",
      fiber: "15g",
      sodium: "610mg"
    },

    chefTips: [
      "Cook each ingredient separately.",
      "Use brown lentils for the best texture.",
      "Fry the onions until completely crispy.",
      "Serve with hot chili sauce."
    ]
  },

  {
    id: 3,

    name: "Chicken Alfredo Pasta",

    description:
      "Creamy Italian pasta with grilled chicken and parmesan cheese",

    image: "images/chad-montano-eeqbbemH9-c-unsplash.jpg",

    rating: 4.7,

    reviews: 375,

    difficulty: "Easy",

    kitchen: "Italian",

    prepTime: 15,

    cookTime: 25,

    servings: 3,

    ingredients: [
      "300g fettuccine pasta",
      "2 chicken breasts",
      "1 cup cooking cream",
      "1 cup parmesan cheese",
      "2 tablespoons butter",
      "2 cloves garlic",
      "1 tablespoon olive oil",
      "Salt to taste",
      "Black pepper to taste"
    ],

    instructions: [
      "Cook the pasta according to the package instructions.",
      "Season the chicken with salt and black pepper.",
      "Cook the chicken until golden on both sides.",
      "Cook the garlic in butter for one minute.",
      "Add the cream, parmesan cheese and pasta.",
      "Slice the chicken and place it over the pasta."
    ],

    nutrition: {
      calories: "680 kcal",
      protein: "42g",
      carbohydrates: "65g",
      fat: "28g",
      fiber: "3g",
      sodium: "740mg"
    },

    chefTips: [
      "Do not boil the cream over high heat.",
      "Save some pasta water for the sauce.",
      "Use freshly grated parmesan cheese.",
      "Leave the chicken to rest before slicing."
    ]
  }
];

var currentRecipeIndex = 0;

function tryAnotherRecipe() {
  var randomIndex;

  do {
    randomIndex = Math.floor(
      Math.random() * recipes.length
    );
  } while (
    recipes.length > 1 &&
    randomIndex === currentRecipeIndex
  );

  currentRecipeIndex = randomIndex;

  displayRecipe(recipes[randomIndex]);
}



function displayRecipe(recipe) {
  

  document.getElementById("recipeImage").src =
    recipe.image;

  document.getElementById("recipeImage").alt =
    recipe.name;

  document.getElementById("recipeRating").textContent =
    recipe.rating;

  document.getElementById("recipeReviews").textContent =
    "(" + recipe.reviews + " reviews)";

  document.getElementById("recipeDifficulty").textContent =
    recipe.difficulty;

  document.getElementById("recipeKitchen").textContent =
    recipe.kitchen;

  document.getElementById("recipeName").textContent =
    recipe.name;

  document.getElementById("recipeDescription").textContent =
    recipe.description;



  document.getElementById("prepTime").textContent =
    recipe.prepTime + " min";

  document.getElementById("cookTime").textContent =
    recipe.cookTime + " min";

  document.getElementById("servings").textContent =
    recipe.servings +
    (recipe.servings === 1 ? " person" : " people");




  var ingredientsCartona = "";

  for (var i = 0; i < recipe.ingredients.length; i++) {
    ingredientsCartona += `
      <li class="ingredient-row d-flex align-items-center gap-3">
        <span class="ingredient-number">
          ${i + 1}
        </span>

        <span>
          ${recipe.ingredients[i]}
        </span>
      </li>
    `;
  }

  document.getElementById("ingredientsList").innerHTML =
    ingredientsCartona;



  var instructionsCartona = "";

  for (
    var i = 0;
    i < recipe.instructions.length;
    i++
  ) {
    instructionsCartona += `
      <div class="instruction-row d-flex align-items-start gap-3">
        <span class="instruction-number">
          ${i + 1}
        </span>

        <p class="mb-0">
          ${recipe.instructions[i]}
        </p>
      </div>
    `;
  }

  document.getElementById("instructionsList").innerHTML =
    instructionsCartona;


  document.getElementById("caloriesValue").textContent =
    recipe.nutrition.calories;

  document.getElementById("proteinValue").textContent =
    recipe.nutrition.protein;

  document.getElementById(
    "carbohydratesValue"
  ).textContent = recipe.nutrition.carbohydrates;

  document.getElementById("fatValue").textContent =
    recipe.nutrition.fat;

  document.getElementById("fiberValue").textContent =
    recipe.nutrition.fiber;

  document.getElementById("sodiumValue").textContent =
    recipe.nutrition.sodium;


  

  var chefTipsCartona = "";

  for (
    var i = 0;
    i < recipe.chefTips.length;
    i++
  ) {
    chefTipsCartona += `
      <div class="tip-card d-flex align-items-center gap-3">
        <i class="fa-solid fa-circle-check"></i>

        <span>
          ${recipe.chefTips[i]}
        </span>
      </div>
    `;
  }

  document.getElementById("chefTipsList").innerHTML =
    chefTipsCartona;



  var recipeAlert =
    document.getElementById("recipeAlert");

  if (recipe.prepTime > 45) {
    recipeAlert.classList.remove("d-none");

    document.getElementById("alertTitle").textContent =
      "Extended Preparation Time";

    document.getElementById("alertText").textContent =
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!";
  } else {
    recipeAlert.classList.add("d-none");
  }
}

displayRecipe(recipes[0]);
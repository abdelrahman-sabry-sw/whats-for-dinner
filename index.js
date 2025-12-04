/********************** data **********************/
var recipes = [
  {
    recipe_name: "Caesar Salad",
    recipe_desc: "Classic salad with crispy romaine and creamy dressing",
    recipe_image: "./images/recipe-01.jpeg",
    rating: {
      average: 4.4,
      count: 198,
    },
    stats: {
      prep_time: "15 min",
      cook_time: "0 min",
      total: 15,
      servings: "2 people",
    },
    difficulty: "Easy",
    category: "Mediterranean",
    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper",
    ],
    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
      "Serve immediately with lemon wedges and fresh black pepper.",
    ],
    chef_tips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve",
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "12g",
      carbohydrates: "18g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg",
    },
  },
  {
    recipe_name: "Honey Garlic Salmon",
    recipe_desc: "Pan-seared salmon with a sweet and savory glaze",
    recipe_image: "./images/recipe-02.jpeg",
    rating: {
      average: 4.9,
      count: 187,
    },
    stats: {
      prep_time: "10 min",
      cook_time: "15 min",
      total: 25,
      servings: "2 people",
    },
    difficulty: "Easy",
    category: "Seafood",
    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced",
    ],
    instructions: [
      "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
      "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
      "Heat olive oil in a large skillet over medium-high heat.",
      "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
      "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
      "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice.",
    ],
    chef_tips: [
      "Don't overcook salmon - it should be slightly pink in the center",
      "Use wild-caught salmon for best flavor and nutrition",
      "Let the sauce caramelize slightly for deeper flavor",
      "Pair with steamed broccoli or asparagus for a complete meal",
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "35g",
      carbohydrates: "28g",
      fat: "14g",
      fiber: "0g",
      sodium: "720mg",
    },
  },
  {
    recipe_name: "Beef Tacos",
    recipe_desc: "Flavorful Mexican tacos with seasoned ground beef",
    recipe_image: "./images/recipe-03.jpeg",
    rating: {
      average: 4.6,
      count: 278,
    },
    stats: {
      prep_time: "15 min",
      cook_time: "20 min",
      total: 35,
      servings: "4 people",
    },
    difficulty: "Easy",
    category: "American",
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa",
    ],
    instructions: [
      "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
      "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
    ],
    chef_tips: [
      "Drain excess fat from beef for healthier tacos",
      "Warm shells in oven for better texture",
      "Prepare all toppings before cooking beef",
      "Use ground turkey for a lighter option",
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "26g",
      carbohydrates: "32g",
      fat: "20g",
      fiber: "4g",
      sodium: "780mg",
    },
  },
  {
    recipe_name: "Vegetable Curry",
    recipe_desc: "Hearty vegetarian curry with coconut milk",
    recipe_image: "./images/recipe-04.jpeg",
    rating: {
      average: 4.6,
      count: 289,
    },
    stats: {
      prep_time: "20 min",
      cook_time: "30 min",
      total: 50,
      servings: "4 people",
    },
    difficulty: "Easy",
    category: "Asian",
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach",
    ],
    instructions: [
      "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Serve hot over basmati rice or with naan bread.",
    ],
    chef_tips: [
      "Add vegetables in order of cooking time needed",
      "Adjust curry powder amount to taste",
      "Use full-fat coconut milk for creamier curry",
      "Add protein like tofu or paneer if desired",
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "14g",
      carbohydrates: "48g",
      fat: "16g",
      fiber: "12g",
      sodium: "480mg",
    },
  },
  {
    recipe_name: "Chicken Tikka Masala",
    recipe_desc: "Rich and creamy Indian curry with tender chicken pieces",
    recipe_image: "./images/recipe-05.jpeg",
    rating: {
      average: 4.7,
      count: 389,
    },
    stats: {
      prep_time: "20 min",
      cook_time: "30 min",
      total: 50,
      servings: "4 people",
    },
    difficulty: "Intermediate",
    category: "Asian",
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
    ],
    chef_tips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice",
    ],
    nutrition: {
      calories: "450 kcal",
      protein: "38g",
      carbohydrates: "24g",
      fat: "22g",
      fiber: "4g",
      sodium: "760mg",
    },
  },
  {
    recipe_name: "Caprese Sandwich",
    recipe_desc: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    recipe_image: "./images/recipe-06.jpeg",
    rating: {
      average: 4.5,
      count: 189,
    },
    stats: {
      prep_time: "10 min",
      cook_time: "5 min",
      total: 15,
      servings: "2 people",
    },
    difficulty: "Easy",
    category: "Italian",
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper",
    ],
    instructions: [
      "Slice ciabatta bread in half horizontally.",
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread.",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
      "Close sandwich, cut in half, and serve immediately.",
    ],
    chef_tips: [
      "Use ripe, in-season tomatoes for best flavor",
      "Buffalo mozzarella is traditional but harder to slice",
      "Toast bread lightly - not too crispy",
      "Add prosciutto or salami for a heartier sandwich",
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "22g",
      carbohydrates: "48g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg",
    },
  },
  {
    recipe_name: "Margherita Pizza",
    recipe_desc: "Classic Italian pizza with fresh mozzarella and basil",
    recipe_image: "./images/recipe-07.jpeg",
    rating: {
      average: 4.9,
      count: 512,
    },
    stats: {
      prep_time: "90 min",
      cook_time: "12 min",
      total: 102,
      servings: "2 people",
    },
    difficulty: "Intermediate",
    category: "Italian",
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping",
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour.",
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.",
    ],
    chef_tips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture",
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "24g",
      carbohydrates: "68g",
      fat: "22g",
      fiber: "4g",
      sodium: "920mg",
    },
  },
  {
    recipe_name: "Pad Thai",
    recipe_desc: "Popular Thai stir-fried noodles with shrimp and peanuts",
    recipe_image: "./images/recipe-08.jpeg",
    rating: {
      average: 4.8,
      count: 445,
    },
    stats: {
      prep_time: "20 min",
      cook_time: "15 min",
      total: 35,
      servings: "2 people",
    },
    difficulty: "Intermediate",
    category: "Asian",
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro",
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro.",
    ],
    chef_tips: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook",
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "32g",
      carbohydrates: "62g",
      fat: "16g",
      fiber: "4g",
      sodium: "1120mg",
    },
  },
];

/********************** global variables **********************/
var recipeName = document.getElementById("recipe-name");
var recipeDescription = document.getElementById("recipe-description");
var recipeImage = document.getElementById("recipe-img");

var ratingAverage = document.getElementById("rating-average");
var ratingCount = document.getElementById("rating-count");

var prepTime = document.getElementById("prep-time-data");
var cookTime = document.getElementById("cook-time-data");
var servingsCount = document.getElementById("servings-count-data");

var recipeDifficulty = document.getElementById("difficulty-badge");
var recipeCategory = document.getElementById("category-badge");

var timeWarning = document.getElementById("time-warning");

var ingredientList = document.getElementById("ingredients-list");
var cheftipList = document.getElementById("cheftip-list");
var instructionsList = document.getElementById("instructions-list");

var caloriesValue = document.getElementById("calories-value");
var proteinValue = document.getElementById("protein-value");
var carbohydratesValue = document.getElementById("carbohydrates-value");
var fatValue = document.getElementById("fat-value");
var fiberValue = document.getElementById("fiber-value");
var sodiumValue = document.getElementById("sodium-value");

var randomRecipeBtn = document.getElementById("random-recipe-btn");

var lastObjectIndex = -1000;

/********************** function calls **********************/
/* for initialization */
displayAll();

/********************** functions **********************/

function displayAll() {
  var objectIndex = null;

  // prevent consecutive chocies
  do {
    objectIndex = getRandomNumber(0, recipes.length - 1);
  } while (objectIndex == lastObjectIndex);
  lastObjectIndex = objectIndex;

  displayRecipe(recipes[objectIndex]);
}

/* min and max are inclusive */
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function displayRecipe(recipe_object) {
  recipeName.textContent = recipe_object.recipe_name;
  recipeDescription.textContent = recipe_object.recipe_desc;
  recipeImage.src = recipe_object.recipe_image;

  recipeDifficulty.textContent = recipe_object.difficulty;
  recipeCategory.textContent = recipe_object.category;

  displayRating(recipe_object);
  displayStats(recipe_object);
  displayTimeWarning(recipe_object);
  displayIngredients(recipe_object);
  displayInstructions(recipe_object);
  displayNutrition(recipe_object);
  displayCheftip(recipe_object);
}

function displayRating(recipe_object) {
  ratingAverage.textContent = recipe_object.rating.average;
  ratingCount.textContent = `(${recipe_object.rating.count} reviews)`;
}

function displayStats(recipe_object) {
  prepTime.textContent = recipe_object.stats.prep_time;
  cookTime.textContent = recipe_object.stats.cook_time;
  servingsCount.textContent = recipe_object.stats.servings;
}

function displayIngredients(recipe_object) {
  var ingredientsListHTML = "";
  for (var i = 0; i < recipe_object.ingredients.length; i++) {
    ingredientsListHTML += `
    <li class="d-flex align-items-start">
      <div
        class="ingredients-item-symbol d-flex align-items-center justify-content-center flex-shrink-0 text-white fs-xs fw-bold rounded-circle"
      >
      ${i + 1}
      </div>
      <span>${recipe_object.ingredients[i]}</span>
    </li>
    `;
  }

  ingredientList.innerHTML = ingredientsListHTML;
}

function displayInstructions(recipe_object) {
  var instructionsListHTML = "";
  for (var i = 0; i < recipe_object.instructions.length; i++) {
    instructionsListHTML += `
    <li class="d-flex align-items-center gap-3">
      <div
        class="instructions-item-symbol d-flex align-items-center justify-content-center text-white fs-xl fw-bold flex-shrink-0 rounded-4"
      >
      ${i + 1}
      </div>
      <span class="instructions-item-text">${
        recipe_object.instructions[i]
      }</span>
    </li>
    `;
  }
  instructionsList.innerHTML = instructionsListHTML;
}

function displayNutrition(recipe_object) {
  caloriesValue.textContent = recipe_object.nutrition.calories;
  proteinValue.textContent = recipe_object.nutrition.protein;
  carbohydratesValue.textContent = recipe_object.nutrition.carbohydrates;
  fatValue.textContent = recipe_object.nutrition.fat;
  fiberValue.textContent = recipe_object.nutrition.fiber;
  sodiumValue.textContent = recipe_object.nutrition.sodium;
}

function displayCheftip(recipe_object) {
  var cheftipListHTML = "";
  for (var i = 0; i < recipe_object.chef_tips.length; i++) {
    cheftipListHTML += `
    <li class="p-3 d-flex align-items-center">
      <i
        class="cheftip-item-icon fs-xl fa-solid fa-circle-check"
      ></i>
      <p class="cheftip-item-text">
        ${recipe_object.chef_tips[i]}
      </p>
    </li>
    `;
  }
  cheftipList.innerHTML = cheftipListHTML;
}

function displayTimeWarning(recipe_object) {
  if (recipe_object.stats.total > 45) {
    timeWarning.classList.remove("d-none");
    timeWarning.classList.add("d-block");
  } else {
    timeWarning.classList.remove("d-block");
    timeWarning.classList.add("d-none");
  }
}

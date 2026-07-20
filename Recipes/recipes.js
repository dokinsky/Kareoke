let recipes = [
    {
        "recipe_name": "Chicken & Cauliflower Rice Bowl",
        "description": "A low-carb friendly, savory bowl using lean chicken and seasoned cauliflower rice.",
        "recommended_meal": "dinner",
        "shelf_life_days": 5,
        "sub_recipes_used": [],
        "total_batch": {
            "ingredients": [
                { "item": "Chicken Breast", "amount": "25 oz" },
                { "item": "Riced Cauliflower", "amount": "5 cups" },
                { "item": "Broccoli", "amount": "5 cups" },
                { "item": "Garlic Powder, Onion Powder, Salt", "amount": "To taste" },
                { "item": "Olive Oil", "amount": "2 tbsp" }
            ],
            "nutrition": { "calories": 2100, "protein_g": 195, "carbs_g": 85, "fat_g": 110, "fiber_g": 35, "sodium_mg": 1400 }
        },
        "meal_split_5": {
            "ingredients": [
                { "item": "Chicken Breast", "amount": "5 oz" },
                { "item": "Riced Cauliflower", "amount": "1 cup" },
                { "item": "Broccoli", "amount": "1 cup" }
            ],
            "nutrition": { "calories": 420, "protein_g": 39, "carbs_g": 17, "fat_g": 22, "fiber_g": 7, "sodium_mg": 280 }
        },
        "instructions": ["Cook chicken breast until tender; slice into strips.", "Sauté cauliflower rice and broccoli in a pan with olive oil and spices.", "Divide the cauliflower-broccoli mixture into 5 containers.", "Place chicken breast on top."]
    },
    {
        "recipe_name": "Chicken & Mushroom Barley Bowl",
        "description": "Hearty, chewy barley paired with savory sautéed mushrooms and tender chicken breast.",
        "recommended_meal": "dinner",
        "shelf_life_days": 5,
        "sub_recipes_used": [],
        "total_batch": {
            "ingredients": [
                { "item": "Chicken Breast", "amount": "25 oz (diced)" },
                { "item": "Pearled Barley (dry)", "amount": "2.5 cups" },
                { "item": "Cremini Mushrooms", "amount": "1 lb (sliced)" },
                { "item": "Chicken Broth", "amount": "6 cups" },
                { "item": "Fresh Thyme", "amount": "1 tbsp" },
                { "item": "Olive Oil", "amount": "2 tbsp" }
            ],
            "nutrition": { "calories": 2300, "protein_g": 185, "carbs_g": 250, "fat_g": 60, "fiber_g": 35, "sodium_mg": 1500 }
        },
        "meal_split_5": {
            "ingredients": [
                { "item": "Chicken & Mushroom Mix", "amount": "5 oz chicken + 0.5 cup mushrooms" },
                { "item": "Cooked Barley", "amount": "approx. 1.5 cups" }
            ],
            "nutrition": { "calories": 460, "protein_g": 37, "carbs_g": 50, "fat_g": 12, "fiber_g": 7, "sodium_mg": 300 }
        },
        "instructions": ["Simmer barley in broth until tender.", "Sauté mushrooms in olive oil.", "Add chicken and thyme; cook through.", "Toss mixture with barley and divide."]
    },
    {
        "recipe_name": "Crispy Pork & Egg White Power Bowl",
        "description": "A high-protein bowl using ground pork rinds and egg white powder.",
        "recommended_meal": "dinner",
        "shelf_life_days": 5,
        "sub_recipes_used": [],
        "total_batch": {
            "ingredients": [
                { "item": "Chicken Breast", "amount": "25 oz" },
                { "item": "Ground Pork Rinds", "amount": "1.5 cups" },
                { "item": "Dried Egg White Powder", "amount": "1/2 cup" },
                { "item": "Egg", "amount": "1" },
                { "item": "Broccoli", "amount": "5 cups" },
                { "item": "Spices", "amount": "2 tbsp" }
            ],
            "nutrition": { "calories": 2050, "protein_g": 220, "carbs_g": 10, "fat_g": 90, "fiber_g": 10, "sodium_mg": 1800 }
        },
        "meal_split_5": {
            "ingredients": [
                { "item": "Crispy Chicken Pieces", "amount": "5 oz" },
                { "item": "Steamed Broccoli", "amount": "1 cup" }
            ],
            "nutrition": { "calories": 410, "protein_g": 44, "carbs_g": 2, "fat_g": 18, "fiber_g": 2, "sodium_mg": 360 }
        },
        "instructions": ["Mix pork rinds, egg white powder, and spices.", "Dip chicken in beaten egg, then coat in mixture.", "Bake at 400°F for 20 minutes.", "Pair with steamed broccoli."]
    },
    {
        "recipe_name": "Garlic-Ginger Chicken Ramen Bowl",
        "description": "Flavorful ramen noodles tossed in a soy-ginger glaze with seared chicken and snap peas.",
        "recommended_meal": "dinner",
        "shelf_life_days": 5,
        "sub_recipes_used": ["Sesame-Soy Sauce"],
        "total_batch": {
            "ingredients": [
                { "item": "Chicken Breast", "amount": "25 oz (diced)" },
                { "item": "Ramen Noodle Blocks", "amount": "5 packs" },
                { "item": "Snap Peas", "amount": "3 cups" },
                { "item": "Green Onions", "amount": "1 bunch" },
                { "item": "Sesame Oil", "amount": "1 tbsp" }
            ],
            "nutrition": { "calories": 2300, "protein_g": 180, "carbs_g": 260, "fat_g": 55, "fiber_g": 15, "sodium_mg": 1300 }
        },
        "meal_split_5": {
            "ingredients": [
                { "item": "Chicken", "amount": "5 oz" },
                { "item": "Noodles & Peas", "amount": "1 bowl portion" }
            ],
            "nutrition": { "calories": 460, "protein_g": 36, "carbs_g": 52, "fat_g": 11, "fiber_g": 3, "sodium_mg": 260 }
        },
        "instructions": ["Cook noodles, drain, and rinse cold.", "Sauté chicken and peas.", "Toss with sauce and top with green onions."]
    },
    {
        "recipe_name": "Garlic-Herb Chicken & Veggie Couscous",
        "description": "A simple bowl featuring seared chicken, roasted bell peppers, and zucchini.",
        "recommended_meal": "dinner",
        "shelf_life_days": 5,
        "sub_recipes_used": ["Lemon-Garlic Herb Vinaigrette"],
        "total_batch": {
            "ingredients": [
                { "item": "Chicken Breast", "amount": "25 oz" },
                { "item": "Fine Couscous", "amount": "2.5 cups" },
                { "item": "Zucchini", "amount": "3 medium" },
                { "item": "Bell Peppers", "amount": "3 medium" },
                { "item": "Olive Oil", "amount": "2 tbsp" }
            ],
            "nutrition": { "calories": 2100, "protein_g": 180, "carbs_g": 200, "fat_g": 60, "fiber_g": 20, "sodium_mg": 1000 }
        },
        "meal_split_5": {
            "ingredients": [
                { "item": "Diced Chicken", "amount": "5 oz" },
                { "item": "Couscous & Veggies", "amount": "1.5 cups" }
            ],
            "nutrition": { "calories": 420, "protein_g": 36, "carbs_g": 40, "fat_g": 12, "fiber_g": 4, "sodium_mg": 200 }
        },
        "instructions": ["Sauté chicken with herbs.", "Add zucchini and peppers.", "Cook couscous and toss all together."]
    },
    {
        "recipe_name": "Kimchi Power Bowl",
        "description": "A vibrant bowl featuring fermented flavors and lean ground turkey.",
        "recommended_meal": "lunch",
        "shelf_life_days": 5,
        "sub_recipes_used": ["Homemade Kimchi"],
        "total_batch": {
            "ingredients": [
                { "item": "Ground Turkey", "amount": "25 oz" },
                { "item": "Brown Rice", "amount": "2.5 cups" },
                { "item": "Kimchi", "amount": "1.5 cups" },
                { "item": "Cucumber", "amount": "1 large" }
            ],
            "nutrition": { "calories": 2250, "protein_g": 180, "carbs_g": 210, "fat_g": 75, "fiber_g": 20, "sodium_mg": 2200 }
        },
        "meal_split_5": {
            "ingredients": [
                { "item": "Turkey", "amount": "5 oz" },
                { "item": "Rice", "amount": "1.5 cups" },
                { "item": "Kimchi", "amount": "0.3 cup" }
            ],
            "nutrition": { "calories": 450, "protein_g": 36, "carbs_g": 42, "fat_g": 15, "fiber_g": 4, "sodium_mg": 440 }
        },
        "instructions": ["Cook rice.", "Brown turkey with soy sauce/sesame oil.", "Portion and top with kimchi."]
    },
    {
        "recipe_name": "Mediterranean Beef Bowl",
        "description": "Spiced ground beef paired with cooling tzatziki and fresh vegetables.",
        "recommended_meal": "lunch",
        "shelf_life_days": 5,
        "sub_recipes_used": ["Greek Yogurt Tzatziki"],
        "total_batch": {
            "ingredients": [
                { "item": "Lean Ground Beef", "amount": "25 oz" },
                { "item": "Brown Rice", "amount": "2.5 cups" },
                { "item": "Cucumber/Tomato/Red Onion", "amount": "2.5 cups" }
            ],
            "nutrition": { "calories": 2500, "protein_g": 160, "carbs_g": 225, "fat_g": 100, "fiber_g": 25, "sodium_mg": 1800 }
        },
        "meal_split_5": {
            "ingredients": [
                { "item": "Beef", "amount": "5 oz" },
                { "item": "Rice", "amount": "1.5 cups" },
                { "item": "Veggies", "amount": "0.5 cup" },
                { "item": "Tzatziki", "amount": "0.25 cup" }
            ],
            "nutrition": { "calories": 500, "protein_g": 32, "carbs_g": 45, "fat_g": 20, "fiber_g": 5, "sodium_mg": 360 }
        },
        "instructions": ["Brown beef with spices.", "Chop fresh veggies.", "Assemble bowls; store tzatziki separately."]
    },
    {
        "recipe_name": "Mediterranean Chicken & Pearl Couscous",
        "description": "Hearty pearl couscous with seared chicken and roasted veggies.",
        "recommended_meal": "dinner",
        "shelf_life_days": 5,
        "sub_recipes_used": ["Lemon-Garlic Herb Vinaigrette"],
        "total_batch": {
            "ingredients": [
                { "item": "Chicken Breast", "amount": "25 oz" },
                { "item": "Pearl Couscous", "amount": "2.5 cups" },
                { "item": "Zucchini/Peppers", "amount": "6 medium" }
            ],
            "nutrition": { "calories": 2200, "protein_g": 182, "carbs_g": 210, "fat_g": 65, "fiber_g": 22, "sodium_mg": 1000 }
        },
        "meal_split_5": {
            "ingredients": [
                { "item": "Chicken", "amount": "5 oz" },
                { "item": "Couscous Mix", "amount": "1.5 cups" }
            ],
            "nutrition": { "calories": 440, "protein_g": 36, "carbs_g": 42, "fat_g": 13, "fiber_g": 4, "sodium_mg": 200 }
        },
        "instructions": ["Roast veggies.", "Cook couscous.", "Sear chicken.", "Toss and divide."]
    },
    {
        "recipe_name": "Mediterranean Chicken & Quinoa Bowl",
        "description": "A protein-packed bowl featuring fluffy quinoa, grilled chicken, and Mediterranean vegetables.",
        "recommended_meal": "lunch",
        "shelf_life_days": 5,
        "sub_recipes_used": ["Chimichurri Sauce"],
        "total_batch": {
            "ingredients": [
                { "item": "Chicken Breast", "amount": "25 oz" },
                { "item": "Quinoa", "amount": "2.5 cups" },
                { "item": "Cherry Tomatoes", "amount": "2.5 cups" }
            ],
            "nutrition": { "calories": 2150, "protein_g": 185, "carbs_g": 200, "fat_g": 65, "fiber_g": 25, "sodium_mg": 1300 }
        },
        "meal_split_5": {
            "ingredients": [
                { "item": "Grilled Chicken", "amount": "5 oz" },
                { "item": "Quinoa", "amount": "1.5 cups" },
                { "item": "Veggie Mix", "amount": "0.5 cup" }
            ],
            "nutrition": { "calories": 430, "protein_g": 37, "carbs_g": 40, "fat_g": 13, "fiber_g": 5, "sodium_mg": 260 }
        },
        "instructions": ["Cook quinoa.", "Grill chicken.", "Combine veggies with quinoa and top with chicken."]
    },
    {
        "recipe_name": "Mediterranean White Bean & Chicken Salad",
        "description": "Refreshing bowl combining Cannellini beans, grilled chicken, and vinaigrette.",
        "recommended_meal": "lunch",
        "shelf_life_days": 5,
        "sub_recipes_used": [],
        "total_batch": {
            "ingredients": [
                { "item": "Chicken Breast", "amount": "25 oz" },
                { "item": "Cannellini Beans", "amount": "3 cans" },
                { "item": "Cherry Tomatoes", "amount": "2 cups" }
            ],
            "nutrition": { "calories": 2100, "protein_g": 180, "carbs_g": 160, "fat_g": 70, "fiber_g": 35, "sodium_mg": 1200 }
        },
        "meal_split_5": {
            "ingredients": [
                { "item": "Chicken", "amount": "5 oz" },
                { "item": "Bean Mix", "amount": "1.5 cups" }
            ],
            "nutrition": { "calories": 420, "protein_g": 36, "carbs_g": 32, "fat_g": 14, "fiber_g": 7, "sodium_mg": 240 }
        },
        "instructions": ["Rinse beans.", "Toss with onions, tomatoes, parsley, and vinaigrette.", "Fold in chicken and divide."]
    },
    {
        "recipe_name": "Overnight Protein Oats",
        "description": "Creamy oats soaked in almond milk with a protein boost.",
        "recommended_meal": "breakfast",
        "shelf_life_days": 5,
        "sub_recipes_used": [],
        "total_batch": {
            "ingredients": [
                { "item": "Rolled Oats", "amount": "2.5 cups" },
                { "item": "Protein Powder", "amount": "5 scoops" },
                { "item": "Almond Milk", "amount": "3 cups" }
            ],
            "nutrition": { "calories": 1900, "protein_g": 140, "carbs_g": 180, "fat_g": 40, "fiber_g": 30, "sodium_mg": 500 }
        },
        "meal_split_5": {
            "ingredients": [{ "item": "Oats Mixture", "amount": "1 jar" }],
            "nutrition": { "calories": 380, "protein_g": 28, "carbs_g": 36, "fat_g": 8, "fiber_g": 6, "sodium_mg": 100 }
        },
        "instructions": ["Combine all ingredients in jars.", "Stir, seal, and refrigerate."]
    },
    {
        "recipe_name": "Sheet Pan Pork & Green Beans",
        "description": "Lean, high-protein, and easy to clean up.",
        "recommended_meal": "dinner",
        "shelf_life_days": 5,
        "sub_recipes_used": [],
        "total_batch": {
            "ingredients": [
                { "item": "Lean Pork Loin", "amount": "25 oz" },
                { "item": "Green Beans", "amount": "5 cups" },
                { "item": "Brown Rice", "amount": "2.5 cups" }
            ],
            "nutrition": { "calories": 2400, "protein_g": 190, "carbs_g": 210, "fat_g": 90, "fiber_g": 30, "sodium_mg": 1500 }
        },
        "meal_split_5": {
            "ingredients": [
                { "item": "Pork", "amount": "5 oz" },
                { "item": "Green Beans", "amount": "1 cup" },
                { "item": "Rice", "amount": "1.5 cups" }
            ],
            "nutrition": { "calories": 480, "protein_g": 38, "carbs_g": 42, "fat_g": 18, "fiber_g": 6, "sodium_mg": 300 }
        },
        "instructions": ["Toss pork and beans with oil and spices.", "Roast at 400°F.", "Divide into containers."]
    },
    {
        "recipe_name": "Somali Spiced Rice (Bariis Iskukaris)",
        "description": "Fragrant one-pot rice with aromatic spices.",
        "recommended_meal": "dinner",
        "shelf_life_days": 5,
        "sub_recipes_used": [],
        "total_batch": {
            "ingredients": [
                { "item": "Basmati Rice", "amount": "2.5 cups" },
                { "item": "Stock", "amount": "4 cups" },
                { "item": "Spices", "amount": "2 tbsp" }
            ],
            "nutrition": { "calories": 2200, "protein_g": 40, "carbs_g": 380, "fat_g": 60, "fiber_g": 15, "sodium_mg": 2000 }
        },
        "meal_split_5": {
            "ingredients": [
                { "item": "Spiced Rice", "amount": "1.5 cups" },
                { "item": "Protein", "amount": "5 oz" }
            ],
            "nutrition": { "calories": 440, "protein_g": 8, "carbs_g": 76, "fat_g": 12, "fiber_g": 3, "sodium_mg": 400 }
        },
        "instructions": ["Sauté aromatics.", "Toast rice with spices.", "Simmer with stock."]
    },
    {
        "recipe_name": "Spinach & Herb Egg Cups",
        "description": "Fluffy, high-protein egg bites baked with fresh spinach and herbs.",
        "recommended_meal": "breakfast",
        "shelf_life_days": 5,
        "sub_recipes_used": [],
        "total_batch": {
            "ingredients": [
                { "item": "Large Eggs", "amount": "10" },
                { "item": "Dried Egg White Powder", "amount": "1/2 cup" },
                { "item": "Fresh Spinach", "amount": "3 cups" }
            ],
            "nutrition": { "calories": 900, "protein_g": 95, "carbs_g": 10, "fat_g": 50, "fiber_g": 4, "sodium_mg": 750 }
        },
        "meal_split_5": {
            "ingredients": [{ "item": "Egg Cups", "amount": "2-3" }],
            "nutrition": { "calories": 180, "protein_g": 19, "carbs_g": 2, "fat_g": 10, "fiber_g": 1, "sodium_mg": 150 }
        },
        "instructions": ["Whisk ingredients.", "Pour into muffin tin.", "Bake at 350°F until set."]
    },
    {
        "recipe_name": "Sweet Potato & Chicken Skillet",
        "description": "Savory diced chicken and caramelized sweet potatoes.",
        "recommended_meal": "dinner",
        "shelf_life_days": 5,
        "sub_recipes_used": [],
        "total_batch": {
            "ingredients": [
                { "item": "Chicken Breast", "amount": "25 oz" },
                { "item": "Sweet Potatoes", "amount": "3 large" },
                { "item": "Kale", "amount": "4 cups" }
            ],
            "nutrition": { "calories": 2150, "protein_g": 180, "carbs_g": 190, "fat_g": 65, "fiber_g": 25, "sodium_mg": 1100 }
        },
        "meal_split_5": {
            "ingredients": [
                { "item": "Diced Chicken", "amount": "5 oz" },
                { "item": "Sweet Potato & Kale Mix", "amount": "1.5 cups" }
            ],
            "nutrition": { "calories": 430, "protein_g": 36, "carbs_g": 38, "fat_g": 13, "fiber_g": 5, "sodium_mg": 220 }
        },
        "instructions": ["Sauté potatoes and onions.", "Add chicken and spices.", "Wilt kale and divide."]
    },
    {
        "recipe_name": "Southwest Black Bean & Turkey Bowl",
        "description": "Seasoned ground turkey, black beans, and peppers.",
        "recommended_meal": "lunch",
        "shelf_life_days": 5,
        "sub_recipes_used": [],
        "total_batch": {
            "ingredients": [
                { "item": "Ground Turkey", "amount": "25 oz" },
                { "item": "Black Beans", "amount": "2 cans" },
                { "item": "Bell Peppers", "amount": "3 medium" }
            ],
            "nutrition": { "calories": 2200, "protein_g": 185, "carbs_g": 170, "fat_g": 60, "fiber_g": 40, "sodium_mg": 1500 }
        },
        "meal_split_5": {
            "ingredients": [
                { "item": "Seasoned Turkey", "amount": "5 oz" },
                { "item": "Black Bean & Veggie Mix", "amount": "1.5 cups" }
            ],
            "nutrition": { "calories": 440, "protein_g": 37, "carbs_g": 34, "fat_g": 12, "fiber_g": 8, "sodium_mg": 300 }
        },
        "instructions": ["Brown turkey.", "Stir in peppers, corn, and beans.", "Divide and store."]
    },
    {
        "recipe_name": "Turkey & Spinach Egg White Scramble",
        "description": "Ground turkey scrambled with egg whites and spinach.",
        "recommended_meal": "breakfast",
        "shelf_life_days": 5,
        "sub_recipes_used": [],
        "total_batch": {
            "ingredients": [
                { "item": "Ground Turkey", "amount": "25 oz" },
                { "item": "Liquid Egg Whites", "amount": "40 oz" },
                { "item": "Fresh Spinach", "amount": "5 cups" }
            ],
            "nutrition": { "calories": 1600, "protein_g": 240, "carbs_g": 20, "fat_g": 60, "fiber_g": 6, "sodium_mg": 850 }
        },
        "meal_split_5": {
            "ingredients": [{ "item": "Turkey-Egg Mix", "amount": "1.5 cups" }],
            "nutrition": { "calories": 320, "protein_g": 48, "carbs_g": 4, "fat_g": 12, "fiber_g": 1, "sodium_mg": 170 }
        },
        "instructions": ["Brown turkey.", "Add peppers and spinach.", "Stir in egg whites until set."]
    },
    {
        "recipe_name": "Turkey and Spinach Stuffed Bell Peppers",
        "description": "Ground turkey and spinach stuffed into bell peppers.",
        "recommended_meal": "dinner",
        "shelf_life_days": 5,
        "sub_recipes_used": [],
        "total_batch": {
            "ingredients": [
                { "item": "Bell Peppers", "amount": "5 large" },
                { "item": "Ground Turkey", "amount": "25 oz" },
                { "item": "Marinara", "amount": "1.5 cups" }
            ],
            "nutrition": { "calories": 2000, "protein_g": 175, "carbs_g": 150, "fat_g": 65, "fiber_g": 25, "sodium_mg": 1600 }
        },
        "meal_split_5": {
            "ingredients": [{ "item": "Stuffed Pepper", "amount": "2 halves" }],
            "nutrition": { "calories": 400, "protein_g": 35, "carbs_g": 30, "fat_g": 13, "fiber_g": 5, "sodium_mg": 320 }
        },
        "instructions": ["Brown turkey with spinach and rice.", "Stuff peppers.", "Bake at 375°F."]
    }
];

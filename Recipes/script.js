let currentIndex = 0;
const container = document.getElementById('recipe-container');
const navContainer = document.getElementById('recipe-nav');

function renderNav() {
    navContainer.innerHTML = recipes.map((r, index) => `
        <button 
            onclick="goToRecipe(${index})" 
            class="meal-${r.recommended_meal} ${index === currentIndex ? 'active' : ''}">
            ${r.recipe_name}
        </button>
    `).join('');
}

function goToRecipe(index) {
    currentIndex = index;
    renderRecipe(currentIndex);
    renderNav();
}
function getUseByDate(shelfLifeDays) {
    const prepDate = new Date(); // Or use a specific date if you set one
    const useByDate = new Date();
    useByDate.setDate(prepDate.getDate() + shelfLifeDays);
    
    return useByDate.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
    });
}

function renderRecipe(index) {
    const recipe = recipes[index];
    let allIngredients = [...recipe.total_batch.ingredients];
    
    // Add sub-recipes to the display list if they exist
    if (recipe.sub_recipes_used) {
        recipe.sub_recipes_used.forEach(subName => {
            if (subRecipes[subName]) {
                allIngredients.push({ item: `--- ${subName} (Sub-recipe) ---`, amount: "" });
                allIngredients.push(...subRecipes[subName].ingredients);
            }
        });
    }

    container.innerHTML = `
        <div class="recipe-card">
            <h2>${recipe.recipe_name}</h2>
            <p><strong>Category:</strong> ${recipe.recommended_meal.toUpperCase()}</p>
            <p><strong>Use By:</strong> ${getUseByDate(recipe.shelf_life_days)}</p>
            
            <h3>Total Batch Prep (Includes Sub-recipes)</h3>
            <ul>${allIngredients.map(i => `<li><strong>${i.item}</strong>: ${i.amount}</li>`).join('')}</ul>
            
            <h3>Instructions:</h3>
            <ol>${recipe.instructions.map(step => `<li>${step}</li>`).join('')}</ol>
            
            ${recipe.sub_recipes_used && recipe.sub_recipes_used.length > 0 ? `
                <h3>Sub-recipe Instructions:</h3>
                ${recipe.sub_recipes_used.map(subName => `
                    <p><strong>${subName}:</strong> ${subRecipes[subName].instructions}</p>
                `).join('')}
            ` : ''}

            <h3>Full Nutrition Analysis</h3>
            <table class="nutrition-table">
                <thead><tr><th>Metric</th><th>Per Meal</th><th>Total Batch</th></tr></thead>
                <tbody>
                    ${Object.keys(recipe.meal_split_5.nutrition).map(key => `
                        <tr>
                            <td><strong>${key.replace('_g', '').replace('_mg', '').toUpperCase()}</strong></td>
                            <td>${recipe.meal_split_5.nutrition[key]} ${key.includes('g') ? 'g' : key.includes('mg') ? 'mg' : 'kcal'}</td>
                            <td>${recipe.total_batch.nutrition[key]} ${key.includes('g') ? 'g' : key.includes('mg') ? 'mg' : 'kcal'}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            
            <div class="pagination">
                <button onclick="prevRecipe()" ${index === 0 ? 'disabled' : ''}>Previous</button>
                <button onclick="nextRecipe()" ${index === recipes.length - 1 ? 'disabled' : ''}>Next</button>
            </div>
        </div>
    `;
}

function nextRecipe() {
    if (currentIndex < recipes.length - 1) {
        currentIndex++;
        renderRecipe(currentIndex);
        renderNav();
    }
}

function prevRecipe() {
    if (currentIndex > 0) {
        currentIndex--;
        renderRecipe(currentIndex);
        renderNav();
    }
}


// Initial Render
renderNav();
renderRecipe(0);

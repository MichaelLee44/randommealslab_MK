const entree1 = 
{
    starter : "Bacon Cheese Fries",
    main: "Beef Burger and Coleslaw",
    dessert: "Deep Fried Ice-Cream"
};



const entree2 = 
{
    starter : "Smoked Salmon On Rye",
    main: "Vegetarian Couscous Rolls",
    dessert: "Fruit Plate"
};

const entree3 = 
{
    starter : "Chips and Hummus",
    main: "Grilled Chicken in Hot Sauce",
    dessert: "Chocolate Ganache Cake"

};

const entree4 = 
{
    starter: "Rye Bread and Whipped Cinnamon Butter",
    main: "Country Fried Chicken in Sausage Gravy",
    dessert: "Banana split"
};

const entree5 = 
{
    starter: "Elote",
    main: "Steak Fajita Quesadilla covered in Queso",
    dessert: "Churros"
};

const entree6 = 
{
    starter: "Italian Loaf Bread with Olive Oil & Garlic Confit",
    main: "Roasted Red Pepper Pasta",
    dessert: "Connoli"
};

// ... add more meal objects
// Add more choices and update the array
const meals = [entree1, entree2, entree3, entree4, entree5, entree6];

function showMeal(meal)
{
    console.log(meal);
    let display = document.querySelector(".randomMeal");
    display.innerHTML = `Start with ${meal["starter"]}\n Followed by ${meal["main"]}\nFor dessert enjoy ${meal["dessert"]}.<br/>`;
}

const randomMeal = function() 
{
    let num = Math.floor( Math.random()*6);
    console.log(num);
    let meal = meals[num];
    console.log(meal);
    showMeal(meal);
}
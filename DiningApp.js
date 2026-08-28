// DiningApp.js

import MealBooking from "./MealBooking.js";

// Create a MealBooking object
const booking1 = new MealBooking("0531", "Joe Blow", "20/07/2026", "Lunch", 2, "Vegetarian");

// Display the booking summary
console.log(booking1.getSummary());

// Change meal type to Breakfast
booking1.mealType = "Breakfast";
console.log(booking1.getSummary());

// Change meal type to Dinner
booking1.mealType = "Dinner";
console.log(booking1.getSummary());
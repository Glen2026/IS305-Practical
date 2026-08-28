// MealBooking.js

class MealBooking {
  // Private fields
  #studentId;
  #studentName;
  #mealDate;
  #mealType;
  #quantity;
  #dietaryNote;
  #bookingStatus;

  constructor(studentId, studentName, mealDate, mealType, quantity, dietaryNote, bookingStatus = "Pending") {
    this.#studentId = studentId;
    this.#studentName = studentName;
    this.#mealDate = mealDate;
    this.#mealType = mealType;   // ✅ Correct assignment
    this.#quantity = quantity;
    this.#dietaryNote = dietaryNote;
    this.#bookingStatus = bookingStatus;
  }

  // Getters
  get studentId() { return this.#studentId; }
  get studentName() { return this.#studentName; }
  get mealDate() { return this.#mealDate; }
  get mealType() { return this.#mealType; }
  get quantity() { return this.#quantity; }
  get dietaryNote() { return this.#dietaryNote; }
  get bookingStatus() { return this.#bookingStatus; }

  // Setters
  set studentId(id) { this.#studentId = id; }
  set studentName(name) { this.#studentName = name; }
  set mealDate(date) { this.#mealDate = date; }
  set mealType(type) {
    if (typeof type !== "string") {
      throw new Error("Meal type must be a string");
    }
    this.#mealType = type;
  }
  set quantity(qty) { this.#quantity = qty; }
  set dietaryNote(note) { this.#dietaryNote = note; }
  set bookingStatus(status) { this.#bookingStatus = status; }

  // Method to calculate total cost based on meal type
  calculateTotal() {
    if (typeof this.#mealType !== "string") {
      throw new Error("Meal type is not set correctly");
    }

    switch (this.#mealType.toLowerCase()) {
      case "breakfast": return this.#quantity * 10;
      case "lunch":     return this.#quantity * 15;
      case "dinner":    return this.#quantity * 20;
      default: throw new Error("Invalid meal type");
    }
  }

  // Method to return a summary of the booking
  getSummary() {
    return `
    Booking Summary:
    Student ID: ${this.#studentId}
    Student Name: ${this.#studentName}
    Meal Date: ${this.#mealDate}
    Meal Type: ${this.#mealType}
    Quantity: ${this.#quantity}
    Dietary Note: ${this.#dietaryNote}
    Booking Status: ${this.#bookingStatus}
    Total Cost: K${this.calculateTotal()}
    `;
  }
}

export default MealBooking;
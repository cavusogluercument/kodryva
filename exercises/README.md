# OOP Practice Exercises

Try each task before looking for a solution. The goal is to explain your design choices, not just make the output work.

## Beginner

### 1. Book and Library
Create a `Book` class with title, author and availability. Add methods to borrow and return a book. Prevent borrowing a book that is already unavailable.

**Practice:** classes, instances, instance methods, encapsulation.

### 2. Employee salary
Create an `Employee` class with a class-level raise rate and an instance-level salary. Add a class method to update the shared rate.

**Practice:** class variables, instance variables, class methods.

## Intermediate

### 3. Payment methods
Create an abstract `PaymentMethod` with a `pay(amount)` contract. Implement `CreditCardPayment` and `BankTransferPayment`.

**Practice:** ABC, abstract methods, polymorphism.

### 4. Shopping cart
Create `Product`, `CartItem` and `ShoppingCart` classes. A cart contains cart items; each item refers to a product. Calculate the total price.

**Practice:** composition, object collaboration.

### 5. Notification service
Create email and SMS notification classes with the same `send(message)` behavior. Write one function that can use either implementation.

**Practice:** duck typing, polymorphism, dependency inversion.

## Advanced

### 6. Discount strategies
Implement fixed and percentage discount strategies. Let a checkout service accept any compatible strategy without changing its own code.

**Practice:** Strategy pattern, Open/Closed Principle.

### 7. Event subscribers
Create a publisher that allows callbacks to subscribe and receive published messages. Prevent duplicate subscriptions.

**Practice:** Observer pattern, collections, callable types.

### 8. Refactor a large class
Imagine a single `ReportManager` class reads data, calculates statistics, formats a report and saves it. Split these responsibilities into focused classes.

**Practice:** Single Responsibility Principle, composition.

## Definition of done

For every exercise:
- [ ] Add type hints.
- [ ] Validate invalid input.
- [ ] Use clear class and method names.
- [ ] Add at least two test cases.
- [ ] Explain which OOP principle the design demonstrates.

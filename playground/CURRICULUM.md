# Kodryva — 50-stage roadmap

The roadmap has five worlds with ten stages each. The browser currently provides five executable core OOP missions and five concept quizzes. The roadmap makes the complete learning path visible; the remaining stages will become executable lessons incrementally.

## World 1 — Python Foundations

Learn the language tools needed to read and write object-oriented programs.

1. **Python object model** — Understand objects, values, identity and type. Practice: Inspect values with type(), id() and isinstance().
2. **Variables and references** — Distinguish a variable name from the object it refers to. Practice: Assign two names to one list and observe shared mutation.
3. **Core data types** — Choose strings, numbers, booleans and None correctly. Practice: Model a product with a name, price and availability.
4. **Collections** — Use lists, tuples, sets and dictionaries to organize data. Practice: Store and query a small inventory.
5. **Conditions and loops** — Control program flow with if, for and while. Practice: Filter products by stock and price.
6. **Functions and scope** — Write reusable functions and understand local scope. Practice: Create a function that calculates a cart total.
7. **Arguments and return values** — Use positional, keyword, default and variable arguments. Practice: Build a flexible order summary function.
8. **Exceptions** — Raise, catch and handle errors without hiding failures. Practice: Validate user input and handle invalid quantities.
9. **Modules and packages** — Organize code into importable modules. Practice: Split a small application into model and utility modules.
10. **Working with files** — Read and write text and JSON data safely. Practice: Save and reload a small catalogue using JSON.

## World 2 — Class Design

Create classes that model state, behavior and clear responsibilities.

11. **Your first class** — Define a class and create instances from it. Practice: Model a Book with a title and author.
12. **Instance attributes** — Store data that belongs to each individual object. Practice: Create two books and prove their titles are independent.
13. **The self parameter** — Understand how instance methods receive their object. Practice: Add a describe() method to a Book class.
14. **The __init__ method** — Initialize valid object state during construction. Practice: Require a non-empty name when creating a User.
15. **Instance methods** — Put behavior close to the data it operates on. Practice: Add borrow() and return_book() to a LibraryBook.
16. **Class attributes** — Share data intentionally across all instances. Practice: Track how many Employee objects have been created.
17. **Class methods** — Use alternative constructors and class-level behavior. Practice: Create a User.from_record() constructor.
18. **Static methods** — Place related utility behavior on a class when appropriate. Practice: Validate an ISBN without reading instance state.
19. **Properties** — Expose controlled attribute access with getters and setters. Practice: Prevent a bank account balance from being set below zero.
20. **String representations** — Create useful __str__ and __repr__ output. Practice: Make a Product readable in logs and debugging.

## World 3 — Object Relationships

Model reuse and collaboration between objects.

21. **Inheritance basics** — Extend an existing class with a specialized child class. Practice: Create Person and Student classes.
22. **Method overriding** — Replace inherited behavior while preserving a consistent interface. Practice: Override describe() for a Student.
23. **super()** — Reuse parent initialization and behavior safely. Practice: Extend an Employee constructor with a department.
24. **IS-A relationships** — Decide when inheritance expresses a genuine subtype. Practice: Evaluate whether ElectricCar is a Car.
25. **Composition** — Build a complex object from smaller collaborating objects. Practice: Build a Car that contains an Engine.
26. **Aggregation** — Model objects that refer to independently managed objects. Practice: Create a Department that groups existing Employees.
27. **Polymorphism** — Use different object types through a shared behavior. Practice: Render multiple notification types through send().
28. **Duck typing** — Rely on supported behavior rather than concrete class identity. Practice: Accept any object that implements a save() method.
29. **Abstract base classes** — Define required behavior for concrete subclasses. Practice: Create an abstract PaymentMethod.
30. **Protocols and interfaces** — Describe structural contracts for collaborating objects. Practice: Type a report exporter by its export() capability.

## World 4 — Advanced OOP

Use Python's object model and design tools responsibly.

31. **Dataclasses** — Reduce boilerplate for data-focused classes. Practice: Represent a Product with dataclasses.
32. **Enums** — Represent a fixed set of named states clearly. Practice: Model order states with an Enum.
33. **Operator overloading** — Implement meaningful behavior for Python operators. Practice: Add two Money values safely.
34. **Iterators and iterables** — Make custom objects work with for loops. Practice: Create a Playlist that can be iterated.
35. **Generators** — Produce values lazily when full materialization is unnecessary. Practice: Generate paginated batches of records.
36. **Context managers** — Manage resources with predictable setup and cleanup. Practice: Create a context manager for a temporary file.
37. **Descriptors** — Understand reusable attribute access control. Practice: Build a reusable positive-number validator.
38. **Mixins** — Compose narrowly focused reusable behaviors. Practice: Add JSON serialization through a mixin.
39. **Multiple inheritance and MRO** — Understand method resolution order and avoid fragile hierarchies. Practice: Inspect and explain a diamond inheritance example.
40. **Testing OOP code** — Test public behavior, edge cases and object collaboration. Practice: Write unit tests for a BankAccount and its failure cases.

## World 5 — Architecture and Projects

Combine OOP concepts into maintainable applications.

41. **SOLID principles** — Apply single responsibility, open-closed and dependency inversion. Practice: Refactor a class that handles storage, validation and reporting.
42. **Dependency injection** — Pass collaborators in instead of constructing hidden dependencies. Practice: Inject a repository into a service class.
43. **Repository pattern** — Separate persistence details from business logic. Practice: Create an in-memory ProductRepository.
44. **Service layer** — Keep application use cases separate from data models. Practice: Implement a CheckoutService.
45. **Domain modeling** — Represent business rules and invariants explicitly. Practice: Model orders, line items and valid transitions.
46. **Logging and observability** — Record meaningful events without leaking sensitive data. Practice: Add structured logs to an order workflow.
47. **Configuration and environment** — Keep environment-specific settings outside core logic. Practice: Load configuration from environment variables.
48. **Project one: Library system** — Combine classes, relationships, validation and persistence. Practice: Build books, members, loans and overdue checks.
49. **Project two: Banking system** — Use encapsulation, transactions, exceptions and tests. Practice: Build accounts, transfers, transaction history and safeguards.
50. **Capstone: E-commerce domain** — Design a small maintainable domain with tests and clear boundaries. Practice: Build catalogue, cart, order, payment abstraction and inventory workflow.

## Implementation status

- 50 curriculum stages are listed with objectives and practice prompts.
- Five browser coding missions are executable today: classes, inheritance, composition, polymorphism and encapsulation.
- Five concept quizzes are connected to those coding missions.
- The remaining 45 stages are roadmap entries, not falsely presented as completed interactive lessons.

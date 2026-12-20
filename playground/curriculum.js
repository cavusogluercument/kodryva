// 50-stage Python OOP curriculum. Roadmap entries are objectives, not yet all executable lessons.
window.OOP_CURRICULUM = [
  {
    "id": 1,
    "name": "Python Foundations",
    "description": "Learn the language tools needed to read and write object-oriented programs.",
    "stages": [
      {
        "number": 1,
        "title": "Python object model",
        "objective": "Understand objects, values, identity and type.",
        "practice": "Inspect values with type(), id() and isinstance()."
      },
      {
        "number": 2,
        "title": "Variables and references",
        "objective": "Distinguish a variable name from the object it refers to.",
        "practice": "Assign two names to one list and observe shared mutation."
      },
      {
        "number": 3,
        "title": "Core data types",
        "objective": "Choose strings, numbers, booleans and None correctly.",
        "practice": "Model a product with a name, price and availability."
      },
      {
        "number": 4,
        "title": "Collections",
        "objective": "Use lists, tuples, sets and dictionaries to organize data.",
        "practice": "Store and query a small inventory."
      },
      {
        "number": 5,
        "title": "Conditions and loops",
        "objective": "Control program flow with if, for and while.",
        "practice": "Filter products by stock and price."
      },
      {
        "number": 6,
        "title": "Functions and scope",
        "objective": "Write reusable functions and understand local scope.",
        "practice": "Create a function that calculates a cart total."
      },
      {
        "number": 7,
        "title": "Arguments and return values",
        "objective": "Use positional, keyword, default and variable arguments.",
        "practice": "Build a flexible order summary function."
      },
      {
        "number": 8,
        "title": "Exceptions",
        "objective": "Raise, catch and handle errors without hiding failures.",
        "practice": "Validate user input and handle invalid quantities."
      },
      {
        "number": 9,
        "title": "Modules and packages",
        "objective": "Organize code into importable modules.",
        "practice": "Split a small application into model and utility modules."
      },
      {
        "number": 10,
        "title": "Working with files",
        "objective": "Read and write text and JSON data safely.",
        "practice": "Save and reload a small catalogue using JSON."
      }
    ]
  },
  {
    "id": 2,
    "name": "Class Design",
    "description": "Create classes that model state, behavior and clear responsibilities.",
    "stages": [
      {
        "number": 11,
        "title": "Your first class",
        "objective": "Define a class and create instances from it.",
        "practice": "Model a Book with a title and author."
      },
      {
        "number": 12,
        "title": "Instance attributes",
        "objective": "Store data that belongs to each individual object.",
        "practice": "Create two books and prove their titles are independent."
      },
      {
        "number": 13,
        "title": "The self parameter",
        "objective": "Understand how instance methods receive their object.",
        "practice": "Add a describe() method to a Book class."
      },
      {
        "number": 14,
        "title": "The __init__ method",
        "objective": "Initialize valid object state during construction.",
        "practice": "Require a non-empty name when creating a User."
      },
      {
        "number": 15,
        "title": "Instance methods",
        "objective": "Put behavior close to the data it operates on.",
        "practice": "Add borrow() and return_book() to a LibraryBook."
      },
      {
        "number": 16,
        "title": "Class attributes",
        "objective": "Share data intentionally across all instances.",
        "practice": "Track how many Employee objects have been created."
      },
      {
        "number": 17,
        "title": "Class methods",
        "objective": "Use alternative constructors and class-level behavior.",
        "practice": "Create a User.from_record() constructor."
      },
      {
        "number": 18,
        "title": "Static methods",
        "objective": "Place related utility behavior on a class when appropriate.",
        "practice": "Validate an ISBN without reading instance state."
      },
      {
        "number": 19,
        "title": "Properties",
        "objective": "Expose controlled attribute access with getters and setters.",
        "practice": "Prevent a bank account balance from being set below zero."
      },
      {
        "number": 20,
        "title": "String representations",
        "objective": "Create useful __str__ and __repr__ output.",
        "practice": "Make a Product readable in logs and debugging."
      }
    ]
  },
  {
    "id": 3,
    "name": "Object Relationships",
    "description": "Model reuse and collaboration between objects.",
    "stages": [
      {
        "number": 21,
        "title": "Inheritance basics",
        "objective": "Extend an existing class with a specialized child class.",
        "practice": "Create Person and Student classes."
      },
      {
        "number": 22,
        "title": "Method overriding",
        "objective": "Replace inherited behavior while preserving a consistent interface.",
        "practice": "Override describe() for a Student."
      },
      {
        "number": 23,
        "title": "super()",
        "objective": "Reuse parent initialization and behavior safely.",
        "practice": "Extend an Employee constructor with a department."
      },
      {
        "number": 24,
        "title": "IS-A relationships",
        "objective": "Decide when inheritance expresses a genuine subtype.",
        "practice": "Evaluate whether ElectricCar is a Car."
      },
      {
        "number": 25,
        "title": "Composition",
        "objective": "Build a complex object from smaller collaborating objects.",
        "practice": "Build a Car that contains an Engine."
      },
      {
        "number": 26,
        "title": "Aggregation",
        "objective": "Model objects that refer to independently managed objects.",
        "practice": "Create a Department that groups existing Employees."
      },
      {
        "number": 27,
        "title": "Polymorphism",
        "objective": "Use different object types through a shared behavior.",
        "practice": "Render multiple notification types through send()."
      },
      {
        "number": 28,
        "title": "Duck typing",
        "objective": "Rely on supported behavior rather than concrete class identity.",
        "practice": "Accept any object that implements a save() method."
      },
      {
        "number": 29,
        "title": "Abstract base classes",
        "objective": "Define required behavior for concrete subclasses.",
        "practice": "Create an abstract PaymentMethod."
      },
      {
        "number": 30,
        "title": "Protocols and interfaces",
        "objective": "Describe structural contracts for collaborating objects.",
        "practice": "Type a report exporter by its export() capability."
      }
    ]
  },
  {
    "id": 4,
    "name": "Advanced OOP",
    "description": "Use Python's object model and design tools responsibly.",
    "stages": [
      {
        "number": 31,
        "title": "Dataclasses",
        "objective": "Reduce boilerplate for data-focused classes.",
        "practice": "Represent a Product with dataclasses."
      },
      {
        "number": 32,
        "title": "Enums",
        "objective": "Represent a fixed set of named states clearly.",
        "practice": "Model order states with an Enum."
      },
      {
        "number": 33,
        "title": "Operator overloading",
        "objective": "Implement meaningful behavior for Python operators.",
        "practice": "Add two Money values safely."
      },
      {
        "number": 34,
        "title": "Iterators and iterables",
        "objective": "Make custom objects work with for loops.",
        "practice": "Create a Playlist that can be iterated."
      },
      {
        "number": 35,
        "title": "Generators",
        "objective": "Produce values lazily when full materialization is unnecessary.",
        "practice": "Generate paginated batches of records."
      },
      {
        "number": 36,
        "title": "Context managers",
        "objective": "Manage resources with predictable setup and cleanup.",
        "practice": "Create a context manager for a temporary file."
      },
      {
        "number": 37,
        "title": "Descriptors",
        "objective": "Understand reusable attribute access control.",
        "practice": "Build a reusable positive-number validator."
      },
      {
        "number": 38,
        "title": "Mixins",
        "objective": "Compose narrowly focused reusable behaviors.",
        "practice": "Add JSON serialization through a mixin."
      },
      {
        "number": 39,
        "title": "Multiple inheritance and MRO",
        "objective": "Understand method resolution order and avoid fragile hierarchies.",
        "practice": "Inspect and explain a diamond inheritance example."
      },
      {
        "number": 40,
        "title": "Testing OOP code",
        "objective": "Test public behavior, edge cases and object collaboration.",
        "practice": "Write unit tests for a BankAccount and its failure cases."
      }
    ]
  },
  {
    "id": 5,
    "name": "Architecture and Projects",
    "description": "Combine OOP concepts into maintainable applications.",
    "stages": [
      {
        "number": 41,
        "title": "SOLID principles",
        "objective": "Apply single responsibility, open-closed and dependency inversion.",
        "practice": "Refactor a class that handles storage, validation and reporting."
      },
      {
        "number": 42,
        "title": "Dependency injection",
        "objective": "Pass collaborators in instead of constructing hidden dependencies.",
        "practice": "Inject a repository into a service class."
      },
      {
        "number": 43,
        "title": "Repository pattern",
        "objective": "Separate persistence details from business logic.",
        "practice": "Create an in-memory ProductRepository."
      },
      {
        "number": 44,
        "title": "Service layer",
        "objective": "Keep application use cases separate from data models.",
        "practice": "Implement a CheckoutService."
      },
      {
        "number": 45,
        "title": "Domain modeling",
        "objective": "Represent business rules and invariants explicitly.",
        "practice": "Model orders, line items and valid transitions."
      },
      {
        "number": 46,
        "title": "Logging and observability",
        "objective": "Record meaningful events without leaking sensitive data.",
        "practice": "Add structured logs to an order workflow."
      },
      {
        "number": 47,
        "title": "Configuration and environment",
        "objective": "Keep environment-specific settings outside core logic.",
        "practice": "Load configuration from environment variables."
      },
      {
        "number": 48,
        "title": "Project one: Library system",
        "objective": "Combine classes, relationships, validation and persistence.",
        "practice": "Build books, members, loans and overdue checks."
      },
      {
        "number": 49,
        "title": "Project two: Banking system",
        "objective": "Use encapsulation, transactions, exceptions and tests.",
        "practice": "Build accounts, transfers, transaction history and safeguards."
      },
      {
        "number": 50,
        "title": "Capstone: E-commerce domain",
        "objective": "Design a small maintainable domain with tests and clear boundaries.",
        "practice": "Build catalogue, cart, order, payment abstraction and inventory workflow."
      }
    ]
  }
];

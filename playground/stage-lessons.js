// Guided lesson content for Python Foundations and Class Design (stages 1–20).
window.OOP_STAGE_LESSONS = [
  {
    "n": 1,
    "title": "Python object model",
    "goal": "Understand that Python programs manipulate objects, and names refer to those objects.",
    "explain": "Every value in Python is an object. An object has a type, a value and an identity. A variable is a name bound to an object; it is not a box that permanently contains a value. `type()` reveals the object's type, `id()` gives its identity during its lifetime, and `isinstance()` checks type membership.",
    "example": "name = \"Ada\"\nscore = 100\nprint(type(name).__name__)       # str\nprint(type(score).__name__)      # int\nprint(isinstance(score, int))    # True",
    "task": "Create a list named scores, print its type, and use isinstance() to check that it is a list.",
    "hint": "Use isinstance(scores, list).",
    "question": "Which three properties describe a Python object?",
    "options": [
      "Type, value and identity",
      "Name, file and memory size",
      "Class, loop and function"
    ],
    "answer": 0,
    "why": "A Python object has a type, a value and an identity."
  },
  {
    "n": 2,
    "title": "Variables and references",
    "goal": "Distinguish assigning a name from copying an object.",
    "explain": "Assignment binds a name to an object. If two names refer to the same mutable list, changing the list through one name is visible through the other. Use `is` to test identity and `==` to compare values. A shallow or deep copy is needed when you want independent mutable data.",
    "example": "first = [1, 2]\nsecond = first\nsecond.append(3)\nprint(first)          # [1, 2, 3]\nprint(first is second) # True",
    "task": "Create two names that refer to the same list. Append an item through the second name and print the first.",
    "hint": "Use second = first, not second = first.copy().",
    "question": "After `b = a`, when a is a list, what is true?",
    "options": [
      "b is a new independent list",
      "a and b refer to the same list",
      "Python automatically deep-copies a"
    ],
    "answer": 1,
    "why": "Assignment binds another name to the same list object."
  },
  {
    "n": 3,
    "title": "Core data types",
    "goal": "Choose suitable built-in types for application data.",
    "explain": "Python commonly uses `int` for whole numbers, `float` for decimal approximations, `str` for text, `bool` for truth values and `None` for the absence of a value. Use Decimal for money calculations where decimal precision matters. Convert input explicitly and validate it before using it.",
    "example": "product_name = \"Notebook\"\nquantity = 3\nunit_price = 49.90\nis_available = True\nsku = None\nprint(type(product_name).__name__, quantity * unit_price)",
    "task": "Create variables for a product name, quantity, price and availability. Print the total cost.",
    "hint": "Multiply quantity by price; use a boolean for availability.",
    "question": "Which built-in type represents the absence of a value?",
    "options": [
      "False",
      "0",
      "None"
    ],
    "answer": 2,
    "why": "None is Python's singleton value for absence of a value."
  },
  {
    "n": 4,
    "title": "Collections",
    "goal": "Select a collection based on how data will be accessed and changed.",
    "explain": "A list is ordered and mutable; a tuple is ordered and immutable; a set stores unique values; a dictionary maps keys to values. Choose the simplest structure that matches the data. Dictionaries are especially useful for records and fast lookup by key.",
    "example": "tasks = [\"read\", \"practice\"]\ncoordinates = (10, 20)\ntags = {\"python\", \"oop\", \"python\"}\nstudent = {\"name\": \"Ada\", \"score\": 95}\nprint(tags)              # unique values\nprint(student[\"name\"])",
    "task": "Create an inventory dictionary with two product names and quantities. Print the quantity for one product.",
    "hint": "Use inventory = {\"pen\": 12, \"book\": 5}.",
    "question": "Which collection stores key-value pairs?",
    "options": [
      "tuple",
      "dict",
      "set"
    ],
    "answer": 1,
    "why": "A dictionary maps unique keys to values."
  },
  {
    "n": 5,
    "title": "Conditions and loops",
    "goal": "Control which statements run and repeat work over collections.",
    "explain": "Use `if/elif/else` to choose a path. Use `for` to iterate over items and `while` when repetition depends on a condition. Prefer iterating directly over a collection rather than manually managing indexes. Avoid infinite loops by ensuring the condition can eventually become false.",
    "example": "prices = [20, 55, 80]\nfor price in prices:\n    if price >= 50:\n        print(\"Premium\", price)\n    else:\n        print(\"Standard\", price)",
    "task": "Loop over a list of scores and print only scores greater than or equal to 70.",
    "hint": "Use `for score in scores:` and an if condition.",
    "question": "Which loop is usually the clearest way to process every item in a list?",
    "options": [
      "for item in items",
      "while True",
      "A manually incremented global counter"
    ],
    "answer": 0,
    "why": "A for loop directly expresses iteration over a collection."
  },
  {
    "n": 6,
    "title": "Functions and scope",
    "goal": "Package reusable behavior into functions and understand local names.",
    "explain": "A function groups a reusable operation. Parameters receive input, and `return` sends a result back to the caller. Names created inside a function are local by default. Prefer explicit inputs and return values over changing global variables; this makes behavior easier to test.",
    "example": "def cart_total(prices):\n    total = sum(prices)\n    return total\n\namount = cart_total([10, 15, 5])\nprint(amount)  # 30",
    "task": "Write a function named calculate_area that accepts width and height and returns their product.",
    "hint": "Define `def calculate_area(width, height):` and return width * height.",
    "question": "What does `return` do in a function?",
    "options": [
      "Prints a value only",
      "Sends a result back to the caller",
      "Repeats the function"
    ],
    "answer": 1,
    "why": "return ends the function call and provides a result to its caller."
  },
  {
    "n": 7,
    "title": "Arguments and return values",
    "goal": "Call functions flexibly and make their input contracts clear.",
    "explain": "Positional arguments are matched by position; keyword arguments are matched by parameter name. Default values make arguments optional. `*args` collects extra positional arguments into a tuple, while `**kwargs` collects extra keyword arguments into a dictionary. Avoid mutable default values such as `items=[]`.",
    "example": "def greet(name, greeting=\"Hello\"):\n    return f\"{greeting}, {name}!\"\n\nprint(greet(\"Ada\"))\nprint(greet(name=\"Lin\", greeting=\"Welcome\"))",
    "task": "Create a function discount_price(price, discount=0.10) that returns the price after discount.",
    "hint": "Return price * (1 - discount).",
    "question": "What is the role of a default parameter value?",
    "options": [
      "It makes an argument optional when omitted",
      "It forces callers to pass the argument twice",
      "It changes the function into a class"
    ],
    "answer": 0,
    "why": "A default value is used when the caller omits that argument."
  },
  {
    "n": 8,
    "title": "Exceptions",
    "goal": "Handle expected failures without silently hiding programming errors.",
    "explain": "Exceptions represent errors or unusual conditions. Raise a clear exception when a function's contract is violated. Catch only errors you can handle meaningfully, and use `finally` or context managers for cleanup. Do not use a broad except block merely to make errors disappear.",
    "example": "def divide(a, b):\n    if b == 0:\n        raise ValueError(\"b must not be zero\")\n    return a / b\n\ntry:\n    print(divide(10, 2))\nexcept ValueError as error:\n    print(\"Invalid input:\", error)",
    "task": "Write safe_int(value) that converts a value to int and returns None if conversion raises ValueError.",
    "hint": "Wrap int(value) in try/except ValueError.",
    "question": "Why should you catch a specific exception type?",
    "options": [
      "To handle only failures you understand",
      "To hide every possible bug",
      "To make Python run faster"
    ],
    "answer": 0,
    "why": "Specific exception handling avoids masking unrelated programming errors."
  },
  {
    "n": 9,
    "title": "Modules and packages",
    "goal": "Split code into files with clear responsibilities and reusable imports.",
    "explain": "A module is a Python file. A package groups modules under a shared namespace. Put related functionality together, expose a small public API, and avoid circular imports. Use `if __name__ == \"__main__\":` for code that should run only when a file is executed directly.",
    "example": "# math_tools.py\ndef square(number):\n    return number ** 2\n\n# app.py\nfrom math_tools import square\nprint(square(5))",
    "task": "Imagine a project with a calculator.py module. Write an import statement that imports the add function from it.",
    "hint": "Use `from calculator import add`.",
    "question": "What is a Python module?",
    "options": [
      "A Python source file that can be imported",
      "A variable inside a loop",
      "A special kind of list"
    ],
    "answer": 0,
    "why": "A module is a file containing Python definitions and statements that can be imported."
  },
  {
    "n": 10,
    "title": "Working with files",
    "goal": "Read and write persistent data safely using context managers.",
    "explain": "Use `with open(...)` so files are closed even if an error occurs. Specify an encoding such as UTF-8 for text. JSON is useful for simple structured data, but it supports only a limited set of data types; convert custom objects to dictionaries or other serializable forms first.",
    "example": "import json\n\nrecord = {\"name\": \"Ada\", \"active\": True}\nwith open(\"record.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump(record, file, indent=2)\n\nwith open(\"record.json\", encoding=\"utf-8\") as file:\n    loaded = json.load(file)\nprint(loaded[\"name\"])",
    "task": "Write a small dictionary to a JSON file using `with open` and `json.dump`.",
    "hint": "Open the file in write mode and pass the file handle to json.dump().",
    "question": "Why use `with open(...)`?",
    "options": [
      "It automatically manages closing the file",
      "It encrypts the file",
      "It makes JSON unnecessary"
    ],
    "answer": 0,
    "why": "The context manager closes the file reliably when the block exits."
  }
,

  {
    "n": 11,
    "title": "Your first class",
    "goal": "Define a class as a blueprint and create independent instances.",
    "explain": "A class defines the attributes and behavior its instances can have. Calling Book(...) creates an instance. Each instance is a separate object, even when two instances come from the same class. Class names conventionally use CapWords.",
    "example": "class Book:\n    pass\n\nfirst = Book()\nsecond = Book()\nprint(type(first).__name__)  # Book\nprint(first is second)       # False",
    "task": "Define a Book class, create two instances and verify that both are Book objects but not the same object.",
    "hint": "Use `class Book:` and then `first = Book()` and `second = Book()`.",
    "question": "What does a class primarily define?",
    "options": [
      "A blueprint for creating objects",
      "A single object that cannot be copied",
      "A file format for Python"
    ],
    "answer": 0,
    "why": "A class defines the structure and behavior used to create its instances."
  },
  {
    "n": 12,
    "title": "Instance attributes",
    "goal": "Store object-specific data on each instance.",
    "explain": "Instance attributes belong to one particular object. They are commonly assigned with `self.attribute` inside an instance method. Two objects of the same class can hold different values. Avoid using a shared mutable class attribute when each instance needs its own list or dictionary.",
    "example": "class Book:\n    def __init__(self, title):\n        self.title = title\n\nfirst = Book(\"Dune\")\nsecond = Book(\"Foundation\")\nprint(first.title)   # Dune\nprint(second.title)  # Foundation",
    "task": "Create two Book objects with different titles and prove that changing one title does not change the other.",
    "hint": "Assign `self.title = title` in `__init__` and create two separate objects.",
    "question": "Where should data unique to each object normally be stored?",
    "options": [
      "As an instance attribute such as self.name",
      "As a global variable",
      "Only as a class attribute"
    ],
    "answer": 0,
    "why": "Instance attributes keep each object's state independent."
  },
  {
    "n": 13,
    "title": "The self parameter",
    "goal": "Understand how an instance method accesses the object that called it.",
    "explain": "When you call `book.describe()`, Python passes `book` as the first argument to the function defined on the class. By convention that parameter is named `self`. It lets the method read and change the current instance's attributes. `self` is a naming convention, not a reserved keyword.",
    "example": "class Book:\n    def __init__(self, title):\n        self.title = title\n\n    def describe(self):\n        return f\"Book: {self.title}\"\n\nbook = Book(\"Dune\")\nprint(book.describe())",
    "task": "Add a describe() instance method that returns the book's title in the format `Book: TITLE`.",
    "hint": "Define `def describe(self):` and use `self.title` in the returned string.",
    "question": "What does Python pass as the first argument when calling an instance method through an object?",
    "options": [
      "The current instance",
      "The class's source-code filename",
      "A new unrelated object"
    ],
    "answer": 0,
    "why": "The current instance is passed automatically and is conventionally received as self."
  },
  {
    "n": 14,
    "title": "The __init__ method",
    "goal": "Initialize valid state and reject invalid objects during construction.",
    "explain": "`__init__` runs after a new instance has been created and initializes its state. It is often called the initializer rather than the true constructor. Validate required inputs here and raise a meaningful exception when an object would otherwise start invalid. Do not return a value from `__init__`.",
    "example": "class User:\n    def __init__(self, name):\n        if not name.strip():\n            raise ValueError(\"Name is required\")\n        self.name = name\n\nuser = User(\"Ada\")",
    "task": "Create a User class that rejects an empty or whitespace-only name with ValueError and stores valid names.",
    "hint": "Check `if not name.strip():` before assigning `self.name`.",
    "question": "What is the main purpose of __init__?",
    "options": [
      "Initialize a newly created instance",
      "Destroy an instance",
      "Import another module"
    ],
    "answer": 0,
    "why": "__init__ sets up the initial state of an instance."
  },
  {
    "n": 15,
    "title": "Instance methods",
    "goal": "Place operations that change an object's state alongside that object.",
    "explain": "An instance method receives `self` and can read or update the instance's state. A method such as `borrow()` can enforce a rule before changing `is_borrowed`. Keeping the rule inside the class prevents callers from having to reproduce the same logic in many places.",
    "example": "class LibraryBook:\n    def __init__(self):\n        self.is_borrowed = False\n\n    def borrow(self):\n        if self.is_borrowed:\n            raise ValueError(\"Already borrowed\")\n        self.is_borrowed = True",
    "task": "Implement borrow() and return_book() so a book cannot be borrowed twice or returned when it is not borrowed.",
    "hint": "Check the current `self.is_borrowed` value and raise ValueError for invalid transitions.",
    "question": "Why put borrow() inside LibraryBook?",
    "options": [
      "It changes and validates that book's own state",
      "It makes every book share the same state",
      "It avoids creating instances"
    ],
    "answer": 0,
    "why": "The instance method can safely operate on the state of the specific book."
  },
  {
    "n": 16,
    "title": "Class attributes",
    "goal": "Share class-level data intentionally across instances.",
    "explain": "A class attribute is defined in the class body and shared through the class unless an instance shadows it with an attribute of the same name. It is useful for constants and shared counters. For a counter, update the class itself (`Employee.count += 1`) rather than `self.count += 1`, which may create an instance attribute.",
    "example": "class Employee:\n    count = 0\n\n    def __init__(self, name):\n        self.name = name\n        Employee.count += 1\n\nfirst = Employee(\"Ada\")\nsecond = Employee(\"Lin\")\nprint(Employee.count)  # 2",
    "task": "Create an Employee class with a class attribute count that increases once for each new employee.",
    "hint": "Set `count = 0` in the class body and increment `Employee.count` in __init__.",
    "question": "Which statement correctly updates a shared class counter?",
    "options": [
      "Employee.count += 1",
      "self.count = 1 in every instance",
      "count += 1 without a class reference"
    ],
    "answer": 0,
    "why": "Updating the class attribute keeps one shared counter for all instances."
  },
  {
    "n": 17,
    "title": "Class methods",
    "goal": "Use class methods for class-level behavior and alternative constructors.",
    "explain": "A class method is decorated with `@classmethod` and receives the class as its first argument, conventionally named `cls`. It is useful for alternative constructors such as `User.from_record(...)`. Using `cls(...)` rather than hard-coding `User(...)` also supports subclasses.",
    "example": "class User:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    @classmethod\n    def from_record(cls, record):\n        return cls(record[\"name\"], record[\"age\"])\n\nuser = User.from_record({\"name\": \"Ada\", \"age\": 30})",
    "task": "Implement User.from_record(record) as a class method that creates a User from a dictionary.",
    "hint": "Use `@classmethod`, accept `cls, record`, and return `cls(record[\"name\"], record[\"age\"])`.",
    "question": "What is passed as the first argument to a class method?",
    "options": [
      "The class itself",
      "The current instance",
      "The module object"
    ],
    "answer": 0,
    "why": "A class method receives the class as cls and can construct instances through it."
  },
  {
    "n": 18,
    "title": "Static methods",
    "goal": "Group related utility behavior without requiring instance or class state.",
    "explain": "A static method uses `@staticmethod` and receives no automatic `self` or `cls` argument. It is appropriate for a utility that logically belongs with a class but does not need to inspect or modify an instance or the class. If a function is not meaningfully related to the class, a module-level function may be clearer.",
    "example": "class ISBN:\n    @staticmethod\n    def digits_only(value):\n        return value.replace(\"-\", \"\").isdigit()\n\nprint(ISBN.digits_only(\"978-0-306-40615-7\"))",
    "task": "Create an ISBN utility class with a static method that validates an ISBN-13 checksum.",
    "hint": "Remove hyphens, require 13 digits, multiply alternating first-12 digits by 1 and 3, then check the final digit.",
    "question": "Which parameter is automatically passed to a static method?",
    "options": [
      "Neither self nor cls",
      "self",
      "cls"
    ],
    "answer": 0,
    "why": "Static methods receive no automatic instance or class argument."
  },
  {
    "n": 19,
    "title": "Properties",
    "goal": "Control attribute access while keeping a simple public interface.",
    "explain": "A property exposes a method like an attribute. `@property` defines a getter, and `@balance.setter` defines controlled assignment. This lets a class validate changes without forcing callers to use methods such as get_balance(). Store the underlying value under a different name, commonly `_balance`, to avoid recursively calling the property.",
    "example": "class Wallet:\n    def __init__(self, balance):\n        self.balance = balance\n\n    @property\n    def balance(self):\n        return self._balance\n\n    @balance.setter\n    def balance(self, value):\n        if value < 0:\n            raise ValueError(\"Balance cannot be negative\")\n        self._balance = value",
    "task": "Implement a Wallet balance property that allows non-negative values and raises ValueError for negative values.",
    "hint": "Use `_balance` internally and validate in the `@balance.setter` method.",
    "question": "What benefit does a property provide?",
    "options": [
      "It allows validation while keeping attribute-style access",
      "It automatically makes an attribute private",
      "It converts every method into a class method"
    ],
    "answer": 0,
    "why": "Properties let a class enforce rules when a public attribute is read or assigned."
  },
  {
    "n": 20,
    "title": "String representations",
    "goal": "Provide readable output for users and useful representations for developers.",
    "explain": "`__str__` returns a readable, user-friendly string used by `str()` and `print()`. `__repr__` returns an unambiguous developer-oriented representation used by `repr()` and often in debugging. Both should return strings. A useful repr ideally makes the object's important state clear.",
    "example": "class Product:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\n    def __str__(self):\n        return f\"{self.name} - {self.price:.2f} TL\"\n\n    def __repr__(self):\n        return f\"Product(name={self.name!r}, price={self.price!r})\"",
    "task": "Implement __str__ and __repr__ for a Product and verify the exact readable string and a useful developer representation.",
    "hint": "Return `Pen - 2.50 TL` from __str__ and include Product, name and price in __repr__.",
    "question": "Which method is primarily intended for a user-friendly string?",
    "options": [
      "__str__",
      "__repr__",
      "__init__"
    ],
    "answer": 0,
    "why": "__str__ provides the readable display string; __repr__ is mainly for debugging."
  }
,

  {
    "n": 21,
    "title": "Inheritance basics",
    "goal": "Extend a parent class with a specialized child.",
    "explain": "Inheritance creates a subtype that reuses parent attributes and methods. Use `class Student(Person):` when every Student can be treated as a Person. Add student-specific behavior without duplicating the parent implementation.",
    "example": "class Person:\n    def __init__(self, name): self.name = name\nclass Student(Person):\n    def study(self): return f\"{self.name} is studying\"\nstudent = Student(\"Ada\")",
    "task": "Create Person and Student. Student must inherit Person, keep its name and implement study().",
    "hint": "Use `class Student(Person):` and initialize parent state with `super().__init__(name)`.",
    "question": "What does inheritance allow?",
    "options": [
      "Reuse and specialize parent behavior",
      "Make every attribute global",
      "Copy objects automatically"
    ],
    "answer": 0,
    "why": "A child class reuses and extends its parent's behavior."
  },
  {
    "n": 22,
    "title": "Method overriding",
    "goal": "Customize inherited behavior with a consistent method interface.",
    "explain": "A child overrides a method by defining the same method name. Calls on the child use its implementation, while the parent remains unchanged. Keep the interface compatible so callers can use either type.",
    "example": "class Person:\n    def describe(self): return \"A person\"\nclass Student(Person):\n    def describe(self): return \"A student\"\nprint(Student().describe())",
    "task": "Override Person.describe() in Student to return `Student: NAME`; retain the parent's output.",
    "hint": "Define `describe(self)` inside Student and use `self.name`.",
    "question": "Which method is normally called on a child instance?",
    "options": [
      "The child's override",
      "Only the parent's version",
      "Both at random"
    ],
    "answer": 0,
    "why": "Python method lookup uses the most specific implementation first."
  },
  {
    "n": 23,
    "title": "super()",
    "goal": "Reuse parent initialization and behavior safely.",
    "explain": "`super()` delegates to the next class in the method resolution order. In a child initializer, `super().__init__(...)` initializes parent state without hard-coding its class name. This supports cooperative inheritance.",
    "example": "class Employee:\n    def __init__(self, name): self.name = name\nclass Manager(Employee):\n    def __init__(self, name, department):\n        super().__init__(name)\n        self.department = department",
    "task": "Create Manager with super() so name and department are both initialized.",
    "hint": "Call `super().__init__(name)` before assigning department.",
    "question": "Why prefer super() to directly calling the parent initializer?",
    "options": [
      "It follows the MRO and supports cooperative inheritance",
      "It skips parent initialization",
      "It makes the method static"
    ],
    "answer": 0,
    "why": "super() follows the method resolution order, making inheritance chains flexible."
  },
  {
    "n": 24,
    "title": "IS-A relationships",
    "goal": "Choose inheritance only for genuine subtype relationships.",
    "explain": "IS-A means a child can safely be used wherever its parent is expected. ElectricCar IS-A Car. Car HAS-A Engine, which is a composition relationship. If a child cannot honor the parent's contract, prefer composition or another abstraction.",
    "example": "class Car:\n    def drive(self): return \"Driving\"\nclass ElectricCar(Car):\n    def charge(self): return \"Charging battery\"\ncar = ElectricCar()",
    "task": "Model ElectricCar as a subtype of Car and add charge() without breaking drive().",
    "hint": "Use `class ElectricCar(Car):`.",
    "question": "Which is a natural IS-A relationship?",
    "options": [
      "ElectricCar is a Car",
      "Car is an Engine",
      "Department is an Employee"
    ],
    "answer": 0,
    "why": "An ElectricCar is a specialized Car; a Car containing an Engine is HAS-A."
  },
  {
    "n": 25,
    "title": "Composition",
    "goal": "Build complex objects from collaborating components.",
    "explain": "Composition models HAS-A. A Car can contain an Engine and delegate start() to it. The containing object coordinates its parts rather than inheriting their type. Injecting collaborators makes designs easier to test and replace.",
    "example": "class Engine:\n    def start(self): return \"Engine started\"\nclass Car:\n    def __init__(self, engine): self.engine = engine\n    def start(self): return self.engine.start()",
    "task": "Create Engine and Car. Inject the Engine and delegate start().",
    "hint": "Store `self.engine = engine`; return `self.engine.start()`.",
    "question": "What relationship does composition represent?",
    "options": [
      "HAS-A",
      "IS-A",
      "Method overriding"
    ],
    "answer": 0,
    "why": "Composition builds larger objects from smaller collaborators."
  },
  {
    "n": 26,
    "title": "Aggregation",
    "goal": "Group references to independently managed objects.",
    "explain": "Aggregation is a loose HAS-A relationship. A Department can group existing Employee objects that continue to exist independently. Python has no aggregation keyword; it is a design convention. Unlike strong composition, the container does not own the component lifecycle.",
    "example": "class Employee:\n    def __init__(self, name): self.name = name\nclass Department:\n    def __init__(self, employees): self.employees = list(employees)\nada = Employee(\"Ada\")\nengineering = Department([ada])",
    "task": "Remove Ada from the department while keeping the Employee object usable.",
    "hint": "Pass existing employees in; use `department.employees.remove(ada)`.",
    "question": "What distinguishes aggregation from strong composition?",
    "options": [
      "Objects can exist independently of the container",
      "It requires inheritance",
      "It only stores primitive values"
    ],
    "answer": 0,
    "why": "Aggregated objects have lifecycles independent of the container."
  },
  {
    "n": 27,
    "title": "Polymorphism",
    "goal": "Use one operation with different implementations.",
    "explain": "Polymorphism lets different types respond to the same operation. A delivery function can call send() on EmailNotification and SMSNotification without branching on concrete classes. Callers depend on behavior, not implementation details.",
    "example": "class Email:\n    def send(self): return \"Email sent\"\nclass SMS:\n    def send(self): return \"SMS sent\"\ndef deliver(notification): return notification.send()",
    "task": "Implement two notification types and pass both through one deliver() function.",
    "hint": "The function should only call `notification.send()`.",
    "question": "What is the main benefit of polymorphism?",
    "options": [
      "Different types share a common behavior",
      "All classes need identical internals",
      "Methods cannot be overridden"
    ],
    "answer": 0,
    "why": "Clients use a shared interface while implementations vary."
  },
  {
    "n": 28,
    "title": "Duck typing",
    "goal": "Rely on supported behavior rather than concrete class identity.",
    "explain": "Duck typing focuses on what an object can do. A persist() function can accept any object with save(), even without a shared parent class. Document expected behavior and handle errors thoughtfully.",
    "example": "class JSONStore:\n    def save(self): return \"JSON saved\"\nclass CloudStore:\n    def save(self): return \"Cloud saved\"\ndef persist(store): return store.save()",
    "task": "Create unrelated classes with save(); make persist() work with both.",
    "hint": "Do not use isinstance() or inheritance; call `store.save()`.",
    "question": "What does duck typing focus on?",
    "options": [
      "Supported operations",
      "Exact class name",
      "Memory address"
    ],
    "answer": 0,
    "why": "Duck typing relies on behavior, not explicit class relationships."
  },
  {
    "n": 29,
    "title": "Abstract base classes",
    "goal": "Define required operations for concrete subclasses.",
    "explain": "The abc module provides ABC and abstractmethod. An ABC with unimplemented abstract methods cannot be instantiated. Concrete subclasses provide the required methods. Use ABCs for explicit runtime contracts; ordinary duck typing may be simpler when enforcement is unnecessary.",
    "example": "from abc import ABC, abstractmethod\nclass PaymentMethod(ABC):\n    @abstractmethod\n    def pay(self, amount): pass\nclass CardPayment(PaymentMethod):\n    def pay(self, amount): return f\"Paid {amount:.2f} by card\"",
    "task": "Define PaymentMethod.pay() as abstract and implement it in CardPayment.",
    "hint": "Import ABC and abstractmethod; decorate pay() with @abstractmethod.",
    "question": "What if a subclass leaves an abstract method unimplemented?",
    "options": [
      "It remains abstract and cannot be instantiated",
      "Python invents an implementation",
      "The parent method disappears"
    ],
    "answer": 0,
    "why": "A concrete subclass must implement inherited abstract methods."
  },
  {
    "n": 30,
    "title": "Protocols and interfaces",
    "goal": "Describe structural contracts with typing.Protocol.",
    "explain": "A Protocol describes required methods and attributes. A class usually need not inherit from it: it can satisfy the contract structurally. Static type checkers use Protocol annotations to check collaborators. Protocols document static contracts; they do not automatically validate every object at runtime.",
    "example": "from typing import Protocol\nclass Exporter(Protocol):\n    def export(self, data: str) -> str: ...\nclass PDFExporter:\n    def export(self, data: str) -> str: return f\"PDF: {data}\"\ndef create_report(exporter: Exporter, data: str) -> str:\n    return exporter.export(data)",
    "task": "Define Exporter Protocol and a PDFExporter that satisfies it without inheriting from Exporter.",
    "hint": "Use `class Exporter(Protocol):` and annotate create_report() with Exporter.",
    "question": "How does a Protocol differ from an ABC?",
    "options": [
      "Structural compatibility without explicit inheritance",
      "Every class must inherit from it",
      "It only creates objects"
    ],
    "answer": 0,
    "why": "Protocols express structural typing through the members an object provides."
  }
,

  {
    "n": 31,
    "title": "Dataclasses",
    "goal": "Reduce boilerplate for data-focused classes.",
    "explain": "`@dataclass` generates useful methods such as `__init__` and `__repr__` from annotated fields. It is ideal for objects whose main job is to store data. Use `field(default_factory=...)` for mutable defaults so each instance gets its own list or dictionary.",
    "example": "from dataclasses import dataclass, field\n\n@dataclass\nclass Product:\n    name: str\n    price: float\n    tags: list[str] = field(default_factory=list)\n\nbook = Product(\"Python OOP\", 25.0)",
    "task": "Create a Product dataclass with name, price and independent tags. Verify generated initialization and that two instances do not share a list.",
    "hint": "Use `@dataclass`, annotate each field and define `tags` with `field(default_factory=list)`.",
    "question": "What is a key benefit of dataclasses?",
    "options": [
      "They generate common data methods from annotated fields",
      "They make every field private",
      "They automatically connect to a database"
    ],
    "answer": 0,
    "why": "Dataclasses reduce boilerplate for data-centric classes."
  },
  {
    "n": 32,
    "title": "Enums",
    "goal": "Represent a fixed set of named states clearly.",
    "explain": "`Enum` defines a finite set of named constants. It prevents scattered magic strings such as `\"pending\"` and `\"shipped\"`. Compare enum members with `is` or equality and access their values through `.value`. Use `auto()` when the underlying value is not part of the public contract.",
    "example": "from enum import Enum\n\nclass OrderStatus(Enum):\n    PENDING = \"pending\"\n    PAID = \"paid\"\n    SHIPPED = \"shipped\"\n\nstatus = OrderStatus.PAID",
    "task": "Define OrderStatus with PENDING, PAID and SHIPPED string values. Verify lookup by value and reject an unknown value.",
    "hint": "Use `class OrderStatus(Enum):` and `OrderStatus(\"paid\")` for value lookup.",
    "question": "Why use an Enum for order states?",
    "options": [
      "To constrain values to a named, finite set",
      "To store arbitrary user text",
      "To avoid defining classes"
    ],
    "answer": 0,
    "why": "Enums replace fragile magic values with named members."
  },
  {
    "n": 33,
    "title": "Operator overloading",
    "goal": "Give operators meaningful behavior for your own value objects.",
    "explain": "Special methods such as `__add__` define how operators work for custom objects. A Money type should preserve its unit and reject addition between different currencies. Return a new value object rather than unexpectedly mutating either operand. Define equality consistently if your domain needs it.",
    "example": "class Money:\n    def __init__(self, amount, currency):\n        self.amount = amount\n        self.currency = currency\n    def __add__(self, other):\n        if self.currency != other.currency:\n            raise ValueError(\"Currency mismatch\")\n        return Money(self.amount + other.amount, self.currency)",
    "task": "Implement Money addition that returns a new Money and rejects mismatched currencies.",
    "hint": "Define `__add__`; compare currencies before constructing a new Money.",
    "question": "Which special method implements `a + b`?",
    "options": [
      "__add__",
      "__init__",
      "__str__"
    ],
    "answer": 0,
    "why": "Python calls __add__ to implement addition for custom objects."
  },
  {
    "n": 34,
    "title": "Iterators and iterables",
    "goal": "Make custom objects work naturally with for loops.",
    "explain": "An iterable returns an iterator from `__iter__`. An iterator implements `__next__` and raises `StopIteration` when exhausted. A container can simply delegate `__iter__` to an internal collection rather than implementing the iterator protocol manually. Each call to iter(container) should provide a fresh traversal when appropriate.",
    "example": "class Playlist:\n    def __init__(self, songs):\n        self.songs = list(songs)\n    def __iter__(self):\n        return iter(self.songs)\n\nplaylist = Playlist([\"Intro\", \"Finale\"])",
    "task": "Implement Playlist so it can be used in a for loop and iterated more than once.",
    "hint": "Return `iter(self.songs)` from `__iter__`.",
    "question": "Which method makes an object iterable?",
    "options": [
      "__iter__",
      "__next__ only",
      "__call__"
    ],
    "answer": 0,
    "why": "An iterable provides an iterator through __iter__."
  },
  {
    "n": 35,
    "title": "Generators",
    "goal": "Produce values lazily instead of building every result at once.",
    "explain": "A generator function contains `yield`. Calling it returns a generator object; values are computed only as iteration requests them. This is useful for large files, paginated APIs and streams. Generators are one-shot iterators, so create a new one for a new traversal.",
    "example": "def batches(records, size):\n    for start in range(0, len(records), size):\n        yield records[start:start + size]\n\nfor batch in batches([1, 2, 3, 4, 5], 2):\n    print(batch)",
    "task": "Write batches(records, size) as a generator that yields slices of the requested size and validates size is positive.",
    "hint": "Use `yield records[start:start + size]` inside a range loop; reject size <= 0.",
    "question": "What does yield do in a generator?",
    "options": [
      "Produces a value and suspends the function until next iteration",
      "Returns from the function permanently",
      "Creates a new thread"
    ],
    "answer": 0,
    "why": "yield produces values lazily and preserves generator state."
  },
  {
    "n": 36,
    "title": "Context managers",
    "goal": "Manage resources with predictable setup and cleanup.",
    "explain": "A context manager supports `with`. `__enter__` acquires or prepares a resource and returns the value bound after `as`; `__exit__` runs even when the block raises, making cleanup reliable. Python also offers `contextlib.contextmanager` for generator-based context managers. Never suppress exceptions unless that is intentional.",
    "example": "class ManagedResource:\n    def __enter__(self):\n        self.open = True\n        return self\n    def __exit__(self, exc_type, exc, traceback):\n        self.open = False\n        return False",
    "task": "Implement a context manager whose open flag becomes true inside with and false after exit, including when the block raises.",
    "hint": "Set the flag in `__enter__`; reset it in `__exit__` and return False.",
    "question": "When is __exit__ called?",
    "options": [
      "When the with block exits, including due to an exception",
      "Only when the block succeeds",
      "Only when the object is deleted"
    ],
    "answer": 0,
    "why": "__exit__ is responsible for cleanup on both normal and exceptional exits."
  },
  {
    "n": 37,
    "title": "Descriptors",
    "goal": "Reuse attribute access and validation logic across classes.",
    "explain": "A descriptor defines `__get__`, `__set__` or `__delete__`. It can centralize validation and storage behavior for attributes used by many classes. Store values under a separate key in the instance dictionary; assigning to the descriptor's own name would recurse. Descriptors power properties, methods and many ORM fields.",
    "example": "class Positive:\n    def __set_name__(self, owner, name):\n        self.storage_name = \"_\" + name\n    def __get__(self, instance, owner):\n        if instance is None: return self\n        return getattr(instance, self.storage_name, None)\n    def __set__(self, instance, value):\n        if value <= 0: raise ValueError(\"Must be positive\")\n        setattr(instance, self.storage_name, value)",
    "task": "Create a reusable Positive descriptor and use it for a Product price; reject zero and negative values.",
    "hint": "Implement `__set_name__`, `__get__` and `__set__`; store using a private backing name.",
    "question": "Which descriptor method handles assignment?",
    "options": [
      "__set__",
      "__iter__",
      "__call__"
    ],
    "answer": 0,
    "why": "__set__ intercepts assignment to a descriptor-managed attribute."
  },
  {
    "n": 38,
    "title": "Mixins",
    "goal": "Compose narrowly focused reusable behaviors.",
    "explain": "A mixin adds one focused capability to another class through inheritance, often without representing a standalone domain entity. Keep mixins small and cooperative: use `super()` when participating in an inheritance chain, and avoid storing unrelated state. A JSON mixin can provide serialization to many domain classes.",
    "example": "import json\n\nclass JsonMixin:\n    def to_json(self):\n        return json.dumps(self.__dict__)\n\nclass User(JsonMixin):\n    def __init__(self, name):\n        self.name = name",
    "task": "Implement a JsonMixin that serializes a User's public data to JSON. Ensure the decoded JSON contains the user's name.",
    "hint": "Use `json.dumps(self.__dict__)` inside `to_json()`.",
    "question": "What is a mixin best suited for?",
    "options": [
      "A small reusable behavior shared by unrelated classes",
      "A mandatory base class for every object",
      "A database table"
    ],
    "answer": 0,
    "why": "Mixins package focused behavior for reuse across classes."
  },
  {
    "n": 39,
    "title": "Multiple inheritance and MRO",
    "goal": "Understand method lookup in multiple inheritance.",
    "explain": "Python supports multiple inheritance and uses the C3 method resolution order (MRO) to determine where methods are found. Inspect it with `ClassName.mro()`. Cooperative methods call `super()` so each class in the chain gets a chance to contribute. Avoid conflicting, unrelated base classes and test the resulting order.",
    "example": "class Root:\n    def label(self): return \"root\"\nclass Left(Root): pass\nclass Right(Root): pass\nclass Leaf(Left, Right): pass\n\nprint([cls.__name__ for cls in Leaf.mro()])",
    "task": "Create a diamond hierarchy and verify the MRO order is Leaf, Left, Right, Root, object.",
    "hint": "Use `class Leaf(Left, Right)` and inspect `Leaf.mro()`.",
    "question": "What does MRO determine?",
    "options": [
      "The order Python searches classes for attributes and methods",
      "The order objects are deleted",
      "The order modules are imported"
    ],
    "answer": 0,
    "why": "MRO defines deterministic method and attribute lookup in inheritance hierarchies."
  },
  {
    "n": 40,
    "title": "Testing OOP code",
    "goal": "Test public behavior, edge cases and collaboration between objects.",
    "explain": "Good object-oriented tests focus on observable behavior rather than private implementation details. Test normal operations, boundary values and failure cases. Use `unittest` or `pytest`, isolate each test and verify state remains valid after a rejected operation. Test collaborators through their public contracts rather than coupling tests to internal attributes.",
    "example": "class BankAccount:\n    def __init__(self, balance=0):\n        if balance < 0: raise ValueError(\"Invalid balance\")\n        self.balance = balance\n    def deposit(self, amount):\n        if amount <= 0: raise ValueError(\"Amount must be positive\")\n        self.balance += amount",
    "task": "Complete the BankAccount behavior and add tests for deposits, invalid amounts and unchanged balance after failure.",
    "hint": "Use unittest.TestCase and assertRaises(ValueError) for invalid operations.",
    "question": "What should a unit test primarily verify?",
    "options": [
      "Observable behavior and important edge cases",
      "The exact private variable names",
      "How many lines a method contains"
    ],
    "answer": 0,
    "why": "Tests should protect behavior and contracts, not incidental implementation details."
  }
,

  {
    "n": 41,
    "title": "SOLID principles",
    "goal": "Design classes with focused responsibilities and replaceable dependencies.",
    "explain": "SOLID is a set of design guidelines. Start with Single Responsibility: one class should have one coherent reason to change. Open/Closed encourages extending behavior without repeatedly editing stable code. Liskov Substitution requires subtypes to honor parent contracts. Interface Segregation favors small focused interfaces. Dependency Inversion makes high-level policy depend on abstractions, not concrete details. Apply these pragmatically; do not create abstractions without a real need.",
    "example": "from typing import Protocol\n\nclass ProductStore(Protocol):\n    def save(self, product: str) -> None: ...\n\nclass ProductService:\n    def __init__(self, store: ProductStore):\n        self.store = store\n    def add(self, product: str) -> None:\n        if not product.strip():\n            raise ValueError(\"Product name required\")\n        self.store.save(product)",
    "task": "Create a focused service that validates product names and delegates storage through a small interface. The service must not create the concrete store itself.",
    "hint": "Inject a store object and give the service only validation and orchestration responsibilities.",
    "question": "Which SOLID principle says a class should have one coherent reason to change?",
    "options": [
      "Single Responsibility Principle",
      "Open/Closed Principle",
      "Interface Segregation Principle"
    ],
    "answer": 0,
    "why": "SRP encourages cohesive classes with focused responsibilities."
  },
  {
    "n": 42,
    "title": "Dependency injection",
    "goal": "Supply collaborators from outside instead of hiding construction inside a class.",
    "explain": "Dependency Injection (DI) means an object receives the collaborators it needs, usually through its constructor. This makes dependencies visible, supports test doubles and lets application wiring choose implementations. DI is a design technique; a large framework is not required. Avoid service locators and hidden global dependencies when simple constructor injection works.",
    "example": "class CheckoutService:\n    def __init__(self, repository, payment_gateway):\n        self.repository = repository\n        self.payment_gateway = payment_gateway\n    def checkout(self, order_id):\n        order = self.repository.get(order_id)\n        return self.payment_gateway.charge(order.total)",
    "task": "Implement CheckoutService with constructor-injected repository and payment gateway. checkout() must fetch the order and charge its total.",
    "hint": "Store both dependencies in __init__; use them in checkout().",
    "question": "What is a main benefit of constructor injection?",
    "options": [
      "Dependencies are explicit and replaceable",
      "It removes the need for objects",
      "It makes every method global"
    ],
    "answer": 0,
    "why": "Injection makes collaborators explicit and easy to substitute in tests."
  },
  {
    "n": 43,
    "title": "Repository pattern",
    "goal": "Separate persistence operations from business rules.",
    "explain": "A Repository presents a collection-like interface for retrieving and storing domain objects. The service depends on methods such as get_by_id() and save(), not on SQL, files or a remote API. A simple in-memory implementation is useful for tests; a database-backed implementation can later satisfy the same contract.",
    "example": "class ProductRepository:\n    def __init__(self): self.items = {}\n    def save(self, product): self.items[product.id] = product\n    def get_by_id(self, product_id): return self.items.get(product_id)",
    "task": "Implement an in-memory ProductRepository with save() and get_by_id(). Saving an existing ID should replace its stored product.",
    "hint": "Use a dictionary keyed by product.id; use dict.get() for missing IDs.",
    "question": "What does a repository hide from business logic?",
    "options": [
      "Persistence implementation details",
      "The meaning of the domain",
      "All validation rules"
    ],
    "answer": 0,
    "why": "A repository isolates storage mechanics behind a domain-friendly API."
  },
  {
    "n": 44,
    "title": "Service layer",
    "goal": "Keep application use cases separate from data objects and storage.",
    "explain": "A service layer coordinates a use case: it loads objects, checks business conditions, invokes collaborators and returns a result. It should not become a giant class containing every rule. Put stable domain invariants close to the domain model and keep persistence in repositories.",
    "example": "class CheckoutService:\n    def __init__(self, cart_repository, payment):\n        self.cart_repository = cart_repository\n        self.payment = payment\n    def checkout(self, cart_id):\n        cart = self.cart_repository.get(cart_id)\n        if cart.total <= 0: raise ValueError(\"Empty cart\")\n        return self.payment.charge(cart.total)",
    "task": "Implement a CheckoutService that loads a cart, rejects a zero or negative total, and delegates payment.",
    "hint": "Keep orchestration in the service; delegate persistence and charging to injected collaborators.",
    "question": "What is the service layer's main responsibility?",
    "options": [
      "Coordinate an application use case",
      "Render every user interface",
      "Replace all domain objects"
    ],
    "answer": 0,
    "why": "Services coordinate workflows across domain objects and collaborators."
  },
  {
    "n": 45,
    "title": "Domain modeling",
    "goal": "Represent business concepts and invariants explicitly.",
    "explain": "A domain model expresses concepts such as Order and LineItem and protects rules such as positive quantity or legal status transitions. Prefer behavior-rich objects over bags of unrelated data when rules belong to the object. Keep invalid states difficult to create, and make transitions explicit.",
    "example": "class Order:\n    ALLOWED = {\"pending\": {\"paid\", \"cancelled\"}, \"paid\": {\"shipped\"}, \"shipped\": set(), \"cancelled\": set()}\n    def __init__(self): self.status = \"pending\"\n    def transition(self, new_status):\n        if new_status not in self.ALLOWED[self.status]: raise ValueError(\"Invalid transition\")\n        self.status = new_status",
    "task": "Implement an Order state machine that permits pending→paid/cancelled and paid→shipped, rejecting all other transitions.",
    "hint": "Check the current status's allowed next states before mutating status.",
    "question": "Why enforce invariants inside a domain object?",
    "options": [
      "To prevent invalid states regardless of caller",
      "To make every field public",
      "To avoid writing tests"
    ],
    "answer": 0,
    "why": "Domain objects protect business rules at the point where state changes."
  },
  {
    "n": 46,
    "title": "Logging and observability",
    "goal": "Record useful events without exposing secrets or sensitive data.",
    "explain": "Use Python's logging module instead of print() for application diagnostics. Choose levels such as DEBUG, INFO, WARNING and ERROR. Include context that helps diagnose a workflow, but never log passwords, payment credentials, access tokens or unnecessary personal data. Configure handlers at the application boundary, not inside every library module.",
    "example": "import logging\n\nlogger = logging.getLogger(__name__)\n\ndef process_order(order_id):\n    logger.info(\"Order processing started\", extra={\"order_id\": order_id})",
    "task": "Create a function that logs an order start at INFO and a rejected order at WARNING. Do not include payment or personal secrets in log messages.",
    "hint": "Use `logging.getLogger(__name__)` and call logger.info()/warning().",
    "question": "Which information should never be written to ordinary application logs?",
    "options": [
      "Passwords and access tokens",
      "A non-sensitive order reference",
      "A processing status"
    ],
    "answer": 0,
    "why": "Logs are valuable operational records and must not expose secrets."
  },
  {
    "n": 47,
    "title": "Configuration and environment",
    "goal": "Keep deployment-specific settings outside core business logic.",
    "explain": "Configuration changes between local development, tests and production. Read environment variables at the application boundary, validate them once and pass typed settings into services. Avoid scattering os.getenv() calls throughout domain classes. Never commit real credentials; use placeholders in examples and a secret manager in deployment.",
    "example": "import os\n\nclass Settings:\n    def __init__(self, environ=None):\n        source = os.environ if environ is None else environ\n        self.environment = source.get(\"APP_ENV\", \"development\")\n        self.debug = self.environment != \"production\"",
    "task": "Implement Settings so an injected environment mapping can override APP_ENV. Production must disable debug; the default environment is development.",
    "hint": "Accept an optional mapping for testability; default to os.environ.",
    "question": "Where should environment-specific configuration be read?",
    "options": [
      "At the application boundary and injected where needed",
      "Inside every domain method",
      "Hard-coded into each class"
    ],
    "answer": 0,
    "why": "Centralized configuration keeps domain logic independent of deployment."
  },
  {
    "n": 48,
    "title": "Project one: Library system",
    "goal": "Combine domain classes, relationships, validation and repository behavior.",
    "explain": "Build a small library domain. Book represents a title, Member represents a borrower and Loan connects a member to a book with due-date information. A LibraryService coordinates checkout and return. Validate availability and membership before changing state. This is a learning-sized example, not a complete production circulation system.",
    "example": "from dataclasses import dataclass\n\n@dataclass\nclass Book:\n    isbn: str\n    title: str\n    available: bool = True\n\nclass Library:\n    def __init__(self): self.books = {}\n    def add_book(self, book): self.books[book.isbn] = book\n    def checkout(self, isbn):\n        book = self.books[isbn]\n        if not book.available: raise ValueError(\"Book unavailable\")\n        book.available = False\n        return book",
    "task": "Complete a mini library: add a book, check it out once, reject a second checkout and return it to availability.",
    "hint": "Track books by ISBN and guard checkout with the availability invariant.",
    "question": "What must a checkout operation verify before lending a book?",
    "options": [
      "That the book exists and is available",
      "That the title has a long name",
      "That the member owns a database"
    ],
    "answer": 0,
    "why": "The domain must reject unknown or already-loaned books."
  },
  {
    "n": 49,
    "title": "Project two: Banking system",
    "goal": "Use encapsulation, transactions, exceptions and tests in a money workflow.",
    "explain": "A banking model must preserve invariants: balances cannot become negative when overdrafts are disallowed, amounts must be positive, and a failed transfer must not partially debit an account. Validate both sides before mutating either account. For real financial systems, concurrency, auditability, authorization and durable transactions require additional infrastructure.",
    "example": "class Account:\n    def __init__(self, balance=0): self.balance = balance\n\ndef transfer(source, target, amount):\n    if amount <= 0: raise ValueError(\"Amount must be positive\")\n    if source.balance < amount: raise ValueError(\"Insufficient funds\")\n    source.balance -= amount\n    target.balance += amount",
    "task": "Implement transfer() so invalid amounts and insufficient funds leave both balances unchanged; successful transfers conserve the total balance.",
    "hint": "Perform all validation before either balance changes.",
    "question": "What prevents a failed transfer from partially changing account state?",
    "options": [
      "Validate all preconditions before mutating either account",
      "Debit first and hope credit succeeds",
      "Ignore insufficient funds"
    ],
    "answer": 0,
    "why": "Precondition checks before mutation preserve atomic behavior in this simple model."
  },
  {
    "n": 50,
    "title": "Capstone: E-commerce domain",
    "goal": "Design a small maintainable domain with clear boundaries and tests.",
    "explain": "Bring the academy together in a small e-commerce domain. Product and CartItem represent catalogue and basket data; Cart calculates totals; an injected PaymentGateway handles payment; CheckoutService coordinates the use case. Validate quantities and prices, keep payment behind an abstraction and test both success and failure paths. This exercise is an educational in-memory model, not a production payment integration.",
    "example": "from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Product:\n    sku: str\n    name: str\n    price: float\n\n@dataclass\nclass CartItem:\n    product: Product\n    quantity: int\n    def subtotal(self):\n        if self.quantity <= 0: raise ValueError(\"Quantity must be positive\")\n        return self.product.price * self.quantity\n\nclass Cart:\n    def __init__(self): self.items = []\n    def add(self, product, quantity): self.items.append(CartItem(product, quantity))\n    @property\n    def total(self): return sum(item.subtotal() for item in self.items)",
    "task": "Complete the e-commerce mini-domain: validate positive price and quantity, calculate cart totals, inject a payment gateway into CheckoutService and test payment success/failure.",
    "hint": "Use dataclasses for values, a Cart property for totals and constructor injection for the gateway.",
    "question": "Which design choice keeps the checkout flow independent of a specific payment provider?",
    "options": [
      "Depend on an injected payment interface",
      "Construct a concrete provider inside every method",
      "Put payment credentials in Product"
    ],
    "answer": 0,
    "why": "An injected abstraction keeps business workflows independent from provider details."
  }

];

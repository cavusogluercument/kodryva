// Executable coding challenges for Python Foundations stages 1–10.
window.OOP_STAGE_CHALLENGES = [
  {
    "n": 1,
    "starter": "# Create a list named scores.\n# Then print its type and check it with isinstance().\nscores = []\n# TODO: add at least one score\nprint(type(scores).__name__)\nis_score_list = isinstance(scores, list)\n",
    "check": "assert isinstance(scores, list) and len(scores) > 0 and is_score_list is True, \"Add at least one score and verify the list with isinstance().\""
  },
  {
    "n": 2,
    "starter": "# Make two names refer to the same list.\n# Append 3 through second.\nfirst = [1, 2]\nsecond = []  # TODO: make second refer to first\nsecond.append(3)\n",
    "check": "assert first is second and first == [1, 2, 3], \"Both names must reference the same list and the append must be visible through first.\""
  },
  {
    "n": 3,
    "starter": "# Create product_name, quantity, unit_price and is_available.\nproduct_name = \"Notebook\"\nquantity = 3\nunit_price = 49.90\nis_available = True\ntotal_cost = 0  # TODO: calculate the total\n",
    "check": "assert product_name == \"Notebook\" and quantity == 3 and unit_price == 49.90 and is_available is True and abs(total_cost - 149.7) < 1e-9, \"Create the four product variables and calculate total_cost.\""
  },
  {
    "n": 4,
    "starter": "# Create an inventory dictionary with two products.\ninventory = {}  # TODO: add two product quantities\nselected_quantity = inventory.get(\"pen\", 0)\n",
    "check": "assert isinstance(inventory, dict) and len(inventory) >= 2 and selected_quantity == inventory[\"pen\"], \"Use a dictionary with at least two products and retrieve one quantity.\""
  },
  {
    "n": 5,
    "starter": "# Keep scores at or above 70 in qualified_scores.\nscores = [55, 70, 82, 49, 95]\nqualified_scores = []  # TODO: keep only scores >= 70\nprint(qualified_scores)\n",
    "check": "assert qualified_scores == [70, 82, 95], \"qualified_scores must contain only scores greater than or equal to 70.\""
  },
  {
    "n": 6,
    "starter": "# Define calculate_area(width, height) and return the product.\ndef calculate_area(width, height):\n    pass  # TODO: return width multiplied by height\n",
    "check": "assert callable(calculate_area) and calculate_area(4, 5) == 20 and calculate_area(2, 3) == 6, \"calculate_area must return width multiplied by height.\""
  },
  {
    "n": 7,
    "starter": "# Define discount_price with a default discount of 10%.\ndef discount_price(price, discount=0.10):\n    return price  # TODO: apply the discount\n",
    "check": "assert callable(discount_price) and abs(discount_price(100) - 90) < 1e-9 and abs(discount_price(200, 0.25) - 150) < 1e-9, \"Support the default 10% discount and a custom discount.\""
  },
  {
    "n": 8,
    "starter": "# Convert value to int; return None when conversion fails.\ndef safe_int(value):\n    # TODO: convert value and handle ValueError\n    return None\n",
    "check": "assert callable(safe_int) and safe_int(\"42\") == 42 and safe_int(\"not-a-number\") is None, \"safe_int must convert valid integers and return None for invalid text.\""
  },
  {
    "n": 9,
    "validateOnly": true,
    "starter": "# Import add from a module named calculator.\nimport calculator  # TODO: import add directly\n",
    "check": "import ast\n_stage_tree = ast.parse(_stage_source)\nassert any(isinstance(node, ast.ImportFrom) and node.module == \"calculator\" and any(alias.name == \"add\" for alias in node.names) for node in ast.walk(_stage_tree)), \"Use: from calculator import add\""
  },
  {
    "n": 10,
    "starter": "import json\n\n# Write this record to record.json using a with statement and json.dump.\nrecord = {\"name\": \"Ada\", \"active\": True}\n# TODO: use with open(...) and json.dump(...)\n",
    "check": "import json\nwith open(\"record.json\", encoding=\"utf-8\") as file:\n    loaded_record = json.load(file)\nassert loaded_record == {\"name\": \"Ada\", \"active\": True}, \"Write the record dictionary to record.json using json.dump.\""
  }
,

  {
    "n": 11,
    "starter": "# Define Book, create two instances and prove they are separate Book objects.\nclass Book:\n    pass  # TODO: create the class body\n\nfirst = Book()\nsecond = Book()\n",
    "check": "assert isinstance(first, Book) and isinstance(second, Book) and first is not second, \"Create two separate instances of Book.\""
  },
  {
    "n": 12,
    "starter": "# Give each Book its own title attribute.\nclass Book:\n    def __init__(self, title):\n        pass  # TODO: store title on this instance\n\nfirst = Book(\"Dune\")\nsecond = Book(\"Foundation\")\nfirst.title = \"Dune Messiah\"  # remove this workaround after implementing __init__\n",
    "check": "assert first.title == \"Dune Messiah\" and second.title == \"Foundation\", \"Store title on each instance; changing one must not change the other.\""
  },
  {
    "n": 13,
    "starter": "# Add describe() to return \"Book: \" followed by the title.\nclass Book:\n    def __init__(self, title):\n        self.title = title\n\n    def describe(self):\n        pass  # TODO: return the description\n\nbook = Book(\"Dune\")\n",
    "check": "assert book.describe() == \"Book: Dune\", \"describe() must use self.title and return the requested text.\""
  },
  {
    "n": 14,
    "starter": "# Reject empty or whitespace-only names.\nclass User:\n    def __init__(self, name):\n        self.name = name  # TODO: validate before assigning\n\nuser = User(\"Ada\")\n",
    "check": "assert user.name == \"Ada\"\ntry:\n    User(\"   \")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"User must reject an empty or whitespace-only name with ValueError.\")"
  },
  {
    "n": 15,
    "starter": "# Implement safe borrow and return transitions.\nclass LibraryBook:\n    def __init__(self):\n        self.is_borrowed = False\n\n    def borrow(self):\n        pass  # TODO: reject an already borrowed book\n\n    def return_book(self):\n        pass  # TODO: reject a book that is not borrowed\n\nbook = LibraryBook()\nbook.borrow()\n",
    "check": "assert book.is_borrowed is True\nbook.return_book()\nassert book.is_borrowed is False\nbook.borrow()\ntry:\n    book.borrow()\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"Borrowing an already borrowed book must raise ValueError.\")"
  },
  {
    "n": 16,
    "starter": "# Count every Employee instance using a class attribute.\nclass Employee:\n    count = 0\n\n    def __init__(self, name):\n        self.name = name\n        # TODO: increment the shared class counter\n\nfirst = Employee(\"Ada\")\nsecond = Employee(\"Lin\")\n",
    "check": "assert Employee.count == 2, \"Increment Employee.count once for every new instance.\""
  },
  {
    "n": 17,
    "starter": "# Implement an alternative constructor with @classmethod.\nclass User:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    @classmethod\n    def from_record(cls, record):\n        pass  # TODO: return a new instance using cls(...)\n\nuser = User.from_record({\"name\": \"Ada\", \"age\": 30})\n",
    "check": "assert isinstance(user, User) and user.name == \"Ada\" and user.age == 30, \"from_record must construct a User from the dictionary.\""
  },
  {
    "n": 18,
    "starter": "# Implement an ISBN-13 checksum validator as a static method.\nclass ISBN:\n    @staticmethod\n    def is_valid(value):\n        # TODO: strip hyphens, validate 13 digits and check checksum\n        return False\n\nvalid_isbn = \"9780306406157\"\ninvalid_isbn = \"9780306406158\"\n",
    "check": "assert ISBN.is_valid(valid_isbn) is True, \"The valid ISBN-13 should pass.\"\nassert ISBN.is_valid(invalid_isbn) is False, \"A wrong checksum must fail.\"\nassert ISBN.is_valid(\"978-0-306-40615-7\") is True, \"Hyphens should be accepted.\"\nassert ISBN.is_valid(\"123\") is False, \"A value with the wrong length must fail.\""
  },
  {
    "n": 19,
    "starter": "# Create a Wallet with a validated balance property.\nclass Wallet:\n    def __init__(self, balance):\n        self.balance = balance\n\n    @property\n    def balance(self):\n        return self._balance\n\n    @balance.setter\n    def balance(self, value):\n        self._balance = value  # TODO: reject negative balances\n\nwallet = Wallet(100)\nwallet.balance = 250\n",
    "check": "assert wallet.balance == 250\ntry:\n    wallet.balance = -1\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"A negative balance must raise ValueError.\")\nassert wallet.balance == 250, \"A rejected update must not change the stored balance.\""
  },
  {
    "n": 20,
    "starter": "# Implement readable and developer representations for Product.\nclass Product:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\n    def __str__(self):\n        pass  # TODO: return \"NAME - 0.00 TL\"\n\n    def __repr__(self):\n        pass  # TODO: include class name and field values\n\nproduct = Product(\"Pen\", 2.5)\n",
    "check": "assert str(product) == \"Pen - 2.50 TL\", \"__str__ must return the readable price string.\"\nrepresentation = repr(product)\nassert \"Product\" in representation and \"Pen\" in representation and \"2.5\" in representation, \"__repr__ must include the class name and important fields.\""
  }
,

  {
    "n": 21,
    "starter": "class Person:\n    def __init__(self, name): self.name = name\nclass Student:  # TODO: inherit from Person\n    def study(self): return f\"{self.name} is studying\"\nstudent = Student(\"Ada\")",
    "check": "assert isinstance(student, Person)\nassert student.name == \"Ada\" and student.study() == \"Ada is studying\""
  },
  {
    "n": 22,
    "starter": "class Person:\n    def __init__(self, name): self.name = name\n    def describe(self): return f\"Person: {self.name}\"\nclass Student(Person):\n    pass  # TODO: override describe()\nperson = Person(\"Ada\")\nstudent = Student(\"Lin\")",
    "check": "assert person.describe() == \"Person: Ada\"\nassert student.describe() == \"Student: Lin\""
  },
  {
    "n": 23,
    "starter": "class Employee:\n    def __init__(self, name): self.name = name\nclass Manager(Employee):\n    def __init__(self, name, department):\n        pass  # TODO: call super() and store department\nmanager = Manager(\"Ada\", \"Engineering\")",
    "check": "assert isinstance(manager, Employee) and manager.name == \"Ada\" and manager.department == \"Engineering\""
  },
  {
    "n": 24,
    "starter": "class Car:\n    def drive(self): return \"Driving\"\nclass ElectricCar:  # TODO: inherit from Car\n    def charge(self): return \"Charging battery\"\ncar = ElectricCar()",
    "check": "assert isinstance(car, Car)\nassert car.drive() == \"Driving\" and car.charge() == \"Charging battery\""
  },
  {
    "n": 25,
    "starter": "class Engine:\n    def start(self): return \"Engine started\"\nclass Car:\n    def __init__(self, engine): pass  # TODO: store engine\n    def start(self): pass  # TODO: delegate\nengine = Engine()\ncar = Car(engine)",
    "check": "assert car.engine is engine\nassert car.start() == \"Engine started\""
  },
  {
    "n": 26,
    "starter": "class Employee:\n    def __init__(self, name): self.name = name\nclass Department:\n    def __init__(self, employees): self.employees = list(employees)\nada = Employee(\"Ada\")\nlin = Employee(\"Lin\")\ndepartment = Department([ada, lin])\n# TODO: remove Ada from the department",
    "check": "assert ada.name == \"Ada\"\nassert ada not in department.employees and lin in department.employees"
  },
  {
    "n": 27,
    "starter": "class EmailNotification:\n    def send(self): pass  # TODO: return \"Email sent\"\nclass SMSNotification:\n    def send(self): pass  # TODO: return \"SMS sent\"\ndef deliver(notification):\n    pass  # TODO: call send()\nresults = [deliver(EmailNotification()), deliver(SMSNotification())]",
    "check": "assert results == [\"Email sent\", \"SMS sent\"]"
  },
  {
    "n": 28,
    "starter": "class JSONStore:\n    def save(self): return \"JSON saved\"\nclass CloudStore:\n    def save(self): return \"Cloud saved\"\ndef persist(store):\n    pass  # TODO: rely on save()\nresults = [persist(JSONStore()), persist(CloudStore())]",
    "check": "assert results == [\"JSON saved\", \"Cloud saved\"]"
  },
  {
    "n": 29,
    "starter": "from abc import ABC, abstractmethod\nclass PaymentMethod(ABC):\n    @abstractmethod\n    def pay(self, amount): pass\nclass CardPayment(PaymentMethod):\n    pass  # TODO: implement pay()\npayment = CardPayment()",
    "check": "assert isinstance(payment, PaymentMethod)\nassert payment.pay(25) == \"Paid 25.00 by card\"\ntry:\n    PaymentMethod()\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError(\"Abstract PaymentMethod must not be instantiated.\")"
  },
  {
    "n": 30,
    "starter": "from typing import Protocol\nclass Exporter(Protocol):\n    def export(self, data: str) -> str: ...\nclass PDFExporter:\n    def export(self, data: str) -> str: return f\"PDF: {data}\"\ndef create_report(exporter, data):\n    pass  # TODO: delegate to exporter.export(data)\nreport = create_report(PDFExporter(), \"Quarterly results\")",
    "check": "assert report == \"PDF: Quarterly results\"\nassert not issubclass(PDFExporter, Exporter), \"Satisfy Protocol structurally, without inheritance.\""
  }
,

  {
    "n": 31,
    "starter": "from dataclasses import dataclass, field\n@dataclass\nclass Product:\n    name: str\n    price: float\n    tags: list[str] = field(default_factory=list)\na = Product(\"Book\", 20.0)\nb = Product(\"Pen\", 2.0)\na.tags.append(\"sale\")",
    "check": "assert a.name == \"Book\" and a.price == 20.0\nassert a.tags == [\"sale\"] and b.tags == [], \"Mutable defaults must not be shared.\"\nassert \"Product\" in repr(a)"
  },
  {
    "n": 32,
    "starter": "from enum import Enum\nclass OrderStatus(Enum):\n    PENDING = \"pending\"\n    PAID = \"paid\"\n    SHIPPED = \"shipped\"\n",
    "check": "assert OrderStatus(\"paid\") is OrderStatus.PAID\nassert [s.value for s in OrderStatus] == [\"pending\", \"paid\", \"shipped\"]\ntry:\n    OrderStatus(\"lost\")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"Unknown status must be rejected.\")"
  },
  {
    "n": 33,
    "starter": "class Money:\n    def __init__(self, amount, currency):\n        self.amount, self.currency = amount, currency\n    def __add__(self, other):\n        pass  # TODO: validate currency and return a new Money\none = Money(10, \"TRY\")\ntwo = Money(5, \"TRY\")\ntotal = one + two",
    "check": "assert total.amount == 15 and total.currency == \"TRY\"\nassert total is not one and total is not two\ntry:\n    one + Money(1, \"USD\")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"Different currencies must not be added.\")"
  },
  {
    "n": 34,
    "starter": "class Playlist:\n    def __init__(self, songs):\n        self.songs = list(songs)\n    def __iter__(self):\n        pass  # TODO: return an iterator over songs\nplaylist = Playlist([\"Intro\", \"Finale\"])",
    "check": "assert list(playlist) == [\"Intro\", \"Finale\"]\nassert list(playlist) == [\"Intro\", \"Finale\"], \"A fresh iteration should work again.\""
  },
  {
    "n": 35,
    "starter": "def batches(records, size):\n    # TODO: reject non-positive size and yield successive slices\n    for start in range(0, len(records), size):\n        yield records[start:start + size]\n",
    "check": "assert list(batches([1, 2, 3, 4, 5], 2)) == [[1, 2], [3, 4], [5]]\ntry:\n    list(batches([1], 0))\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"Batch size must be positive.\")"
  },
  {
    "n": 36,
    "starter": "class ManagedResource:\n    def __init__(self): self.open = False\n    def __enter__(self):\n        pass  # TODO: mark open and return self\n    def __exit__(self, exc_type, exc, traceback):\n        pass  # TODO: close and do not suppress exceptions\nresource = ManagedResource()\nwith resource as active:\n    assert active is resource and resource.open",
    "check": "assert resource.open is False, \"Resource must close after normal exit.\"\ntry:\n    with resource:\n        raise RuntimeError(\"test\")\nexcept RuntimeError:\n    pass\nelse:\n    raise AssertionError(\"The original exception should propagate.\")\nassert resource.open is False, \"Resource must close after exceptional exit.\""
  },
  {
    "n": 37,
    "starter": "class Positive:\n    def __set_name__(self, owner, name):\n        self.storage_name = \"_\" + name\n    def __get__(self, instance, owner):\n        if instance is None: return self\n        return getattr(instance, self.storage_name, None)\n    def __set__(self, instance, value):\n        pass  # TODO: reject non-positive values and store safely\nclass Product:\n    price = Positive()\n    def __init__(self, price): self.price = price\nproduct = Product(10)",
    "check": "assert product.price == 10\nproduct.price = 20\nassert product.price == 20\ntry:\n    product.price = 0\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"Zero must be rejected.\")\nassert product.price == 20, \"Rejected assignment must preserve previous value.\""
  },
  {
    "n": 38,
    "starter": "import json\nclass JsonMixin:\n    def to_json(self):\n        pass  # TODO: serialize instance data\nclass User(JsonMixin):\n    def __init__(self, name): self.name = name\nuser = User(\"Ada\")",
    "check": "assert json.loads(user.to_json()) == {\"name\": \"Ada\"}"
  },
  {
    "n": 39,
    "starter": "class Root: pass\nclass Left(Root): pass\nclass Right(Root): pass\nclass Leaf(Left, Right): pass\n",
    "check": "assert Leaf.mro() == [Leaf, Left, Right, Root, object]\nassert issubclass(Leaf, Root)"
  },
  {
    "n": 40,
    "starter": "import unittest\nclass BankAccount:\n    def __init__(self, balance=0):\n        if balance < 0: raise ValueError(\"Invalid balance\")\n        self.balance = balance\n    def deposit(self, amount):\n        if amount <= 0: raise ValueError(\"Amount must be positive\")\n        self.balance += amount\nclass BankAccountTests(unittest.TestCase):\n    def test_deposit(self):\n        account = BankAccount(10)\n        account.deposit(5)\n        self.assertEqual(account.balance, 15)\n    def test_invalid_deposit_keeps_balance(self):\n        account = BankAccount(10)\n        with self.assertRaises(ValueError): account.deposit(0)\n        self.assertEqual(account.balance, 10)\n\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(BankAccountTests)\nresult = unittest.TestResult()\nsuite.run(result)",
    "check": "assert result.wasSuccessful(), f\"BankAccount tests failed: {result.failures} {result.errors}\"\nassert result.testsRun == 2"
  }
,

  {
    "n": 41,
    "starter": "class ProductStore:\n    def save(self, product): raise NotImplementedError\nclass InMemoryStore(ProductStore):\n    def __init__(self): self.items = []\n    def save(self, product): self.items.append(product)\nclass ProductService:\n    def __init__(self, store): self.store = store\n    def add(self, product):\n        # TODO: reject blank names and delegate to store\n        pass\nstore = InMemoryStore()\nservice = ProductService(store)\nservice.add(\"Keyboard\")",
    "check": "assert store.items == [\"Keyboard\"]\ntry:\n    service.add(\" \")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"Blank product names must be rejected.\")\nassert store.items == [\"Keyboard\"]"
  },
  {
    "n": 42,
    "starter": "class FakeRepository:\n    def get(self, order_id): return type(\"Order\", (), {\"total\": 42})()\nclass FakePayment:\n    def __init__(self): self.charged = []\n    def charge(self, amount): self.charged.append(amount); return \"paid\"\nclass CheckoutService:\n    def __init__(self, repository, payment):\n        pass  # TODO: inject and store collaborators\n    def checkout(self, order_id):\n        pass  # TODO: fetch order and charge total\npayment = FakePayment()\nservice = CheckoutService(FakeRepository(), payment)\nresult = service.checkout(\"order-1\")",
    "check": "assert result == \"paid\"\nassert payment.charged == [42]"
  },
  {
    "n": 43,
    "starter": "class Product:\n    def __init__(self, product_id, name): self.id, self.name = product_id, name\nclass ProductRepository:\n    def __init__(self): self.items = {}\n    def save(self, product):\n        pass  # TODO: store by product.id\n    def get_by_id(self, product_id):\n        pass  # TODO: return object or None\nrepo = ProductRepository()\nitem = Product(7, \"Book\")\nrepo.save(item)",
    "check": "assert repo.get_by_id(7) is item\nassert repo.get_by_id(999) is None\nreplacement = Product(7, \"Updated\")\nrepo.save(replacement)\nassert repo.get_by_id(7) is replacement"
  },
  {
    "n": 44,
    "starter": "class Cart:\n    def __init__(self, total): self.total = total\nclass FakeRepository:\n    def get(self, cart_id): return Cart(25)\nclass FakePayment:\n    def charge(self, amount): return f\"charged:{amount}\"\nclass CheckoutService:\n    def __init__(self, repository, payment):\n        self.repository, self.payment = repository, payment\n    def checkout(self, cart_id):\n        # TODO: reject non-positive total and delegate payment\n        pass\nservice = CheckoutService(FakeRepository(), FakePayment())",
    "check": "assert service.checkout(\"cart-1\") == \"charged:25\"\nclass EmptyRepository:\n    def get(self, cart_id): return Cart(0)\ntry:\n    CheckoutService(EmptyRepository(), FakePayment()).checkout(\"empty\")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"Empty carts must not be charged.\")"
  },
  {
    "n": 45,
    "starter": "class Order:\n    ALLOWED = {\"pending\": {\"paid\", \"cancelled\"}, \"paid\": {\"shipped\"}, \"shipped\": set(), \"cancelled\": set()}\n    def __init__(self): self.status = \"pending\"\n    def transition(self, new_status):\n        pass  # TODO: validate before changing status\norder = Order()\norder.transition(\"paid\")\norder.transition(\"shipped\")",
    "check": "assert order.status == \"shipped\"\ntry:\n    order.transition(\"cancelled\")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"Shipped orders cannot be cancelled in this model.\")\nassert order.status == \"shipped\""
  },
  {
    "n": 46,
    "starter": "import logging\nimport io\nstream = io.StringIO()\nhandler = logging.StreamHandler(stream)\nlogger = logging.getLogger(\"academy.order\")\nlogger.handlers = [handler]\nlogger.setLevel(logging.INFO)\nlogger.propagate = False\n\ndef process_order(order_id, accepted=True):\n    # TODO: log INFO for start and WARNING when rejected\n    pass\nprocess_order(\"ORD-42\", accepted=False)\nhandler.flush()\nlogged = stream.getvalue()",
    "check": "assert \"ORD-42\" in logged and \"WARNING\" in logged.upper()\nassert \"password\" not in logged.lower() and \"token\" not in logged.lower()"
  },
  {
    "n": 47,
    "starter": "class Settings:\n    def __init__(self, environ=None):\n        # TODO: use injected mapping or os.environ\n        self.environment = \"development\"\n        self.debug = True\nsettings = Settings({\"APP_ENV\": \"production\"})",
    "check": "assert settings.environment == \"production\"\nassert settings.debug is False\nassert Settings({}).environment == \"development\"\nassert Settings({}).debug is True"
  },
  {
    "n": 48,
    "starter": "from dataclasses import dataclass\n@dataclass\nclass Book:\n    isbn: str\n    title: str\n    available: bool = True\nclass Library:\n    def __init__(self): self.books = {}\n    def add_book(self, book): self.books[book.isbn] = book\n    def checkout(self, isbn):\n        # TODO: look up book, reject unavailable, mark unavailable and return it\n        pass\n    def return_book(self, isbn):\n        # TODO: mark book available\n        pass\nlibrary = Library()\nbook = Book(\"978-1\", \"OOP\")\nlibrary.add_book(book)\nassert library.checkout(\"978-1\") is book",
    "check": "assert book.available is False\ntry:\n    library.checkout(\"978-1\")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"A book cannot be checked out twice.\")\nlibrary.return_book(\"978-1\")\nassert book.available is True"
  },
  {
    "n": 49,
    "starter": "class Account:\n    def __init__(self, balance=0): self.balance = balance\n\ndef transfer(source, target, amount):\n    # TODO: validate positive amount and sufficient funds before changing balances\n    pass\nsource, target = Account(100), Account(20)\ntransfer(source, target, 30)",
    "check": "assert (source.balance, target.balance) == (70, 50)\ntry:\n    transfer(source, target, 1000)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"Insufficient funds must be rejected.\")\nassert (source.balance, target.balance) == (70, 50)\ntry:\n    transfer(source, target, 0)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"Non-positive transfers must be rejected.\")"
  },
  {
    "n": 50,
    "starter": "from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Product:\n    sku: str\n    name: str\n    price: float\n@dataclass\nclass CartItem:\n    product: Product\n    quantity: int\n    def subtotal(self):\n        # TODO: validate positive price and quantity\n        return self.product.price * self.quantity\nclass Cart:\n    def __init__(self): self.items = []\n    def add(self, product, quantity): self.items.append(CartItem(product, quantity))\n    @property\n    def total(self): return sum(item.subtotal() for item in self.items)\nclass FakeGateway:\n    def charge(self, amount): return amount > 0\nclass CheckoutService:\n    def __init__(self, gateway): self.gateway = gateway\n    def checkout(self, cart):\n        # TODO: reject empty cart and call injected gateway\n        pass\ncart = Cart()\ncart.add(Product(\"A1\", \"Book\", 12.5), 2)\nresult = CheckoutService(FakeGateway()).checkout(cart)",
    "check": "assert cart.total == 25.0 and result is True\ntry:\n    cart.add(Product(\"BAD\", \"Invalid\", -1), 1)\n    _ = cart.total\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"Negative prices must be rejected.\")\ntry:\n    CheckoutService(FakeGateway()).checkout(Cart())\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"Empty carts must not be checked out.\")"
  }

];

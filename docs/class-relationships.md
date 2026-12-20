# UML Class Relationships

This page gives a quick visual reference for the relationships used in the lessons.

## Inheritance — IS-A

A `Manager` is an `Employee`. The child class specializes the parent class.

```mermaid
classDiagram
    class Employee {
        +name: str
        +work() str
    }
    class Manager {
        +team_size: int
        +manage() str
    }
    Employee <|-- Manager
```

## Composition — HAS-A

A `Car` has an `Engine`. The car delegates engine behavior instead of inheriting from it.

```mermaid
classDiagram
    class Car {
        +brand: str
        +start() str
    }
    class Engine {
        +horsepower: int
        +start() str
    }
    Car *-- Engine
```

## Dependency — USES-A

A `Checkout` uses a `DiscountPolicy`. It depends on the behavior contract, not a specific implementation.

```mermaid
classDiagram
    class DiscountPolicy {
        <<interface>>
        +apply(amount) float
    }
    class NoDiscount {
        +apply(amount) float
    }
    class PercentageDiscount {
        +percentage: float
        +apply(amount) float
    }
    class Checkout {
        -policy: DiscountPolicy
        +total(amount) float
    }
    DiscountPolicy <|.. NoDiscount
    DiscountPolicy <|.. PercentageDiscount
    Checkout --> DiscountPolicy
```

## Quick comparison

| Relationship | Meaning | Typical signal |
|---|---|---|
| Inheritance | IS-A | A specialized type |
| Composition | HAS-A | An object owns/contains another object |
| Association | KNOWS/WORKS-WITH | Objects collaborate |
| Dependency | USES | One object temporarily calls another |

Do not choose inheritance only to reuse code. Prefer composition when the relationship is not truly IS-A.

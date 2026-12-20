# Python OOP relationship diagrams

These diagrams are teaching aids for the Academy's class-design and object-relationship modules.

## Inheritance — IS-A

```mermaid
classDiagram
    class Animal {
      +name: str
      +speak()
    }
    class Dog {
      +fetch()
    }
    Animal <|-- Dog
```

A Dog **is an** Animal. Use inheritance when the subtype can safely stand in for the base type.

## Composition — HAS-A, owned lifecycle

```mermaid
classDiagram
    class Car {
      +engine: Engine
      +start()
    }
    class Engine {
      +ignite()
    }
    Car *-- Engine : owns
```

A Car is composed of an Engine. The owner controls the component's lifecycle in this teaching example.

## Aggregation — HAS-A, shared lifecycle

```mermaid
classDiagram
    class Team {
      +members: list
    }
    class Player {
      +name: str
    }
    Team o-- Player : groups
```

A Team groups Player objects, but Players can exist independently of a particular Team.

## Polymorphism

```mermaid
classDiagram
    class Shape {
      <<interface>>
      +area()
    }
    class Circle {
      +radius
      +area()
    }
    class Rectangle {
      +width
      +height
      +area()
    }
    Shape <|.. Circle
    Shape <|.. Rectangle
```

Different concrete objects respond to the same operation through a shared contract.

## Dependency injection

```mermaid
classDiagram
    class OrderService {
      -repository
      +create_order()
    }
    class OrderRepository {
      <<interface>>
      +save(order)
    }
    class SqlOrderRepository {
      +save(order)
    }
    OrderRepository <|.. SqlOrderRepository
    OrderService --> OrderRepository : receives
```

The service depends on an abstraction and receives its implementation from outside. This reduces coupling and makes testing easier.

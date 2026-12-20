"""Lesson 09 — Composition / Bileşim.

Composition models a HAS-A relationship: a Car HAS-A Engine.
Prefer composition when an object should delegate work to another object
rather than inherit its implementation.
"""


class Engine:
    def __init__(self, horsepower: int) -> None:
        if horsepower <= 0:
            raise ValueError("Horsepower must be positive.")
        self.horsepower = horsepower
        self.running = False

    def start(self) -> str:
        self.running = True
        return "Engine started."


class Car:
    def __init__(self, brand: str, engine: Engine) -> None:
        self.brand = brand
        self.engine = engine

    def start(self) -> str:
        return f"{self.brand}: {self.engine.start()}"


if __name__ == "__main__":
    car = Car("Anatolia", Engine(150))
    print(car.start())
    print(f"Engine power: {car.engine.horsepower} HP")

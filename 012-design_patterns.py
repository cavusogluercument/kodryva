"""Lesson 12 — Design patterns / Tasarım kalıpları.

Three small, practical examples:
- Factory: centralizes object creation.
- Strategy: makes an algorithm replaceable.
- Observer: notifies subscribers when state changes.

Patterns are tools, not goals. Prefer the simplest design that solves the problem.
"""

from typing import Callable


class EmailNotifier:
    def send(self, message: str) -> str:
        return f"Email sent: {message}"


class SMSNotifier:
    def send(self, message: str) -> str:
        return f"SMS sent: {message}"


class NotifierFactory:
    @staticmethod
    def create(channel: str) -> object:
        notifiers = {"email": EmailNotifier, "sms": SMSNotifier}
        try:
            return notifiers[channel.lower()]()
        except KeyError as error:
            raise ValueError(f"Unsupported channel: {channel}") from error


class FixedShipping:
    def calculate(self, weight: float) -> float:
        return 50.0


class ExpressShipping:
    def calculate(self, weight: float) -> float:
        return 50.0 + 12.0 * weight


class NewsPublisher:
    def __init__(self) -> None:
        self._subscribers: list[Callable[[str], None]] = []

    def subscribe(self, callback: Callable[[str], None]) -> None:
        if callback not in self._subscribers:
            self._subscribers.append(callback)

    def publish(self, news: str) -> None:
        for callback in tuple(self._subscribers):
            callback(news)


if __name__ == "__main__":
    notifier = NotifierFactory.create("email")
    print(notifier.send("Welcome to OOP."))

    for strategy in (FixedShipping(), ExpressShipping()):
        print(f"Shipping: {strategy.calculate(2):.2f} TRY")

    publisher = NewsPublisher()
    publisher.subscribe(lambda news: print(f"Subscriber received: {news}"))
    publisher.publish("Lesson 12 is available.")

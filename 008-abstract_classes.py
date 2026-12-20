"""Lesson 08 — Abstract classes (ABC) / Soyut sınıflar.

An abstract class defines a contract. It cannot be instantiated while it
contains abstract methods that have not been implemented by a subclass.
"""

from abc import ABC, abstractmethod


class Notification(ABC):
    @abstractmethod
    def send(self, message: str) -> str:
        """Send a notification and return a human-readable result."""


class EmailNotification(Notification):
    def __init__(self, address: str) -> None:
        self.address = address

    def send(self, message: str) -> str:
        return f"Email to {self.address}: {message}"


class SMSNotification(Notification):
    def __init__(self, phone_number: str) -> None:
        self.phone_number = phone_number

    def send(self, message: str) -> str:
        return f"SMS to {self.phone_number}: {message}"


def notify(channel: Notification, message: str) -> None:
    print(channel.send(message))


if __name__ == "__main__":
    email = EmailNotification("learner@example.com")
    sms = SMSNotification("+90 555 000 00 00")
    notify(email, "Your lesson is ready.")
    notify(sms, "Your lesson is ready.")
    # Notification() raises TypeError: its abstract method is not implemented.

"""Lesson 11 — SOLID principles / SOLID prensipleri.

This compact example demonstrates:
- Single Responsibility: Invoice stores invoice data; InvoicePrinter formats it.
- Open/Closed: new discount policies can be added without editing Checkout.
- Liskov Substitution: every DiscountPolicy can be used by Checkout.
- Interface Segregation: small focused protocols are preferable to huge APIs.
- Dependency Inversion: Checkout depends on the DiscountPolicy abstraction.
"""

from dataclasses import dataclass
from typing import Protocol


@dataclass(frozen=True)
class Invoice:
    customer: str
    amount: float


class InvoicePrinter:
    def render(self, invoice: Invoice) -> str:
        return f"Invoice for {invoice.customer}: {invoice.amount:.2f} TRY"


class DiscountPolicy(Protocol):
    def apply(self, amount: float) -> float:
        """Return the amount after discount."""


class NoDiscount:
    def apply(self, amount: float) -> float:
        return amount


class PercentageDiscount:
    def __init__(self, percentage: float) -> None:
        if not 0 <= percentage <= 100:
            raise ValueError("Percentage must be between 0 and 100.")
        self.percentage = percentage

    def apply(self, amount: float) -> float:
        return amount * (1 - self.percentage / 100)


class Checkout:
    def __init__(self, policy: DiscountPolicy) -> None:
        self.policy = policy

    def total(self, amount: float) -> float:
        if amount < 0:
            raise ValueError("Amount cannot be negative.")
        return self.policy.apply(amount)


if __name__ == "__main__":
    invoice = Invoice("Ada", 1_000)
    print(InvoicePrinter().render(invoice))
    print(f"No discount: {Checkout(NoDiscount()).total(1_000):.2f} TRY")
    print(f"10% discount: {Checkout(PercentageDiscount(10)).total(1_000):.2f} TRY")

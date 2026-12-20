"""Domain model for the employee management project."""

from dataclasses import dataclass


@dataclass
class Employee:
    employee_id: int
    name: str
    department: str
    salary: float
    active: bool = True

    def __post_init__(self) -> None:
        self.name = self.name.strip()
        self.department = self.department.strip()
        if self.employee_id <= 0:
            raise ValueError("Employee ID must be positive.")
        if not self.name:
            raise ValueError("Employee name cannot be empty.")
        if not self.department:
            raise ValueError("Department cannot be empty.")
        if self.salary < 0:
            raise ValueError("Salary cannot be negative.")

    def give_raise(self, amount: float) -> None:
        if amount <= 0:
            raise ValueError("Raise amount must be positive.")
        if not self.active:
            raise ValueError("Inactive employees cannot receive a raise.")
        self.salary = round(self.salary + amount, 2)

    def deactivate(self) -> None:
        self.active = False

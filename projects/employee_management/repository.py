"""Repository layer: storage operations are isolated from business rules."""

from typing import Dict, List, Optional, Protocol

from employee import Employee


class EmployeeRepository(Protocol):
    def add(self, employee: Employee) -> None: ...
    def get(self, employee_id: int) -> Optional[Employee]: ...
    def list_all(self) -> List[Employee]: ...


class InMemoryEmployeeRepository:
    def __init__(self) -> None:
        self._employees: Dict[int, Employee] = {}

    def add(self, employee: Employee) -> None:
        if employee.employee_id in self._employees:
            raise ValueError(f"Employee {employee.employee_id} already exists.")
        self._employees[employee.employee_id] = employee

    def get(self, employee_id: int) -> Optional[Employee]:
        return self._employees.get(employee_id)

    def list_all(self) -> List[Employee]:
        return sorted(self._employees.values(), key=lambda item: item.employee_id)

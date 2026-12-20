"""Application service containing employee management use cases."""

from typing import List

from employee import Employee
from repository import EmployeeRepository


class EmployeeService:
    def __init__(self, repository: EmployeeRepository) -> None:
        self._repository = repository

    def hire(self, employee: Employee) -> None:
        self._repository.add(employee)

    def find(self, employee_id: int) -> Employee:
        employee = self._repository.get(employee_id)
        if employee is None:
            raise LookupError(f"Employee {employee_id} was not found.")
        return employee

    def employees(self, include_inactive: bool = False) -> List[Employee]:
        records = self._repository.list_all()
        if include_inactive:
            return records
        return [employee for employee in records if employee.active]

    def increase_salary(self, employee_id: int, amount: float) -> Employee:
        employee = self.find(employee_id)
        employee.give_raise(amount)
        return employee

    def dismiss(self, employee_id: int) -> Employee:
        employee = self.find(employee_id)
        employee.deactivate()
        return employee

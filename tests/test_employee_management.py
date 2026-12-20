"""Unit tests for the Employee Management capstone."""

from pathlib import Path
import sys
import unittest

PROJECT_DIR = Path(__file__).resolve().parents[1] / "projects" / "employee_management"
sys.path.insert(0, str(PROJECT_DIR))

from employee import Employee
from repository import InMemoryEmployeeRepository
from service import EmployeeService


class EmployeeModelTests(unittest.TestCase):
    def test_strips_text_fields(self):
        employee = Employee(1, " Ada ", " Engineering ", 1000)
        self.assertEqual(employee.name, "Ada")
        self.assertEqual(employee.department, "Engineering")

    def test_rejects_invalid_employee(self):
        with self.assertRaises(ValueError):
            Employee(0, "Ada", "Engineering", 1000)
        with self.assertRaises(ValueError):
            Employee(1, " ", "Engineering", 1000)
        with self.assertRaises(ValueError):
            Employee(1, "Ada", "Engineering", -1)

    def test_raise_updates_salary(self):
        employee = Employee(1, "Ada", "Engineering", 1000)
        employee.give_raise(250)
        self.assertEqual(employee.salary, 1250)

    def test_raise_must_be_positive(self):
        employee = Employee(1, "Ada", "Engineering", 1000)
        with self.assertRaises(ValueError):
            employee.give_raise(0)


class EmployeeServiceTests(unittest.TestCase):
    def setUp(self):
        self.repository = InMemoryEmployeeRepository()
        self.service = EmployeeService(self.repository)
        self.service.hire(Employee(1, "Ada", "Engineering", 1000))
        self.service.hire(Employee(2, "Alan", "Research", 2000))

    def test_duplicate_ids_are_rejected(self):
        with self.assertRaises(ValueError):
            self.service.hire(Employee(1, "Grace", "Engineering", 3000))

    def test_find_missing_employee_raises(self):
        with self.assertRaises(LookupError):
            self.service.find(99)

    def test_salary_increase(self):
        employee = self.service.increase_salary(1, 500)
        self.assertEqual(employee.salary, 1500)

    def test_dismiss_hides_employee_from_active_list(self):
        self.service.dismiss(2)
        self.assertEqual([item.employee_id for item in self.service.employees()], [1])
        self.assertEqual(len(self.service.employees(include_inactive=True)), 2)

    def test_inactive_employee_cannot_receive_raise(self):
        self.service.dismiss(2)
        with self.assertRaises(ValueError):
            self.service.increase_salary(2, 100)


if __name__ == "__main__":
    unittest.main()

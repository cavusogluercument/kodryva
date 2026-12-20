"""Small command-line interface for the employee management project."""

from employee import Employee
from repository import InMemoryEmployeeRepository
from service import EmployeeService


def main() -> None:
    service = EmployeeService(InMemoryEmployeeRepository())
    print("Employee Management Demo")
    print("------------------------")

    service.hire(Employee(1, "Ada Lovelace", "Engineering", 75_000))
    service.hire(Employee(2, "Alan Turing", "Research", 82_000))
    service.increase_salary(1, 5_000)

    for employee in service.employees():
        print(
            f"#{employee.employee_id} | {employee.name} | "
            f"{employee.department} | {employee.salary:,.2f} TRY"
        )

    service.dismiss(2)
    print("\nActive employees after dismissal:")
    for employee in service.employees():
        print(f"- {employee.name}")


if __name__ == "__main__":
    main()

# Employee Management — OOP Capstone

A small, dependency-free Python application that combines the OOP concepts taught in lessons 01–12.

## Features

- Hire and list employees
- Find an employee by ID
- Increase salary with input validation
- Deactivate employees without deleting their history
- Keep business rules separate from storage and command-line interaction

## Architecture

```text
main.py       CLI / presentation layer
   |
service.py    Use cases and business rules
   |
repository.py Storage contract + in-memory implementation
   |
employee.py   Employee domain model
```

The repository is injected into `EmployeeService`, demonstrating dependency inversion. The `EmployeeRepository` protocol allows a different storage implementation to replace the in-memory one.

## Run

From the repository root:

```bash
python projects/employee_management/main.py
```

## Concepts demonstrated

| Concept | Where |
|---|---|
| Classes and instances | `Employee`, repository and service |
| Encapsulation | Employee behavior methods |
| Dataclasses | Employee model |
| Type hints and Protocol | Repository contract |
| Composition | Service has a repository |
| Dependency inversion | Service depends on repository protocol |
| Separation of concerns | CLI, service, repository and model |

## Scope

This teaching project uses in-memory storage. Data is reset when the program exits; database persistence, authentication and a web interface are intentionally out of scope.

# Kodryva

<p align="center"><img src="playground/assets/kodryva-logo.png" alt="Kodryva — Code. Learn. Evolve." width="760"></p>

**Code. Learn. Evolve.**

> A practical, bilingual (Turkish & English) learning repository for understanding Object-Oriented Programming in Python — from the first class to professional design principles.

[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![Tests](https://github.com/cavusogluercument/kodryva/actions/workflows/ci.yml/badge.svg)](https://github.com/cavusogluercument/kodryva/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Learn OOP through progressive, runnable examples based on practical software scenarios. Lessons include Turkish explanations, English terminology, and standard-library-only code.

[Launch the live Academy](https://cavusogluercument.github.io/kodryva/playground/) · [Changelog](CHANGELOG.md)

## Learning path

| # | Topic | Key concepts |
|---|---|---|
| 01 | [Classes & Instances](001-class_instance.py) | Classes, objects, `__init__`, `self`, instance attributes |
| 02 | [Class Variables](002-class_variables.py) | Shared state, instance state, attribute lookup |
| 03 | [Methods](003-methods.py) | Instance, class and static methods; factory methods |
| 04 | [Inheritance](004-inherit.py) | Parent/child classes, `super()`, overriding |
| 05 | [Dunder Methods](005-dunder_method.py) | `__repr__`, `__str__`, `__add__`, `__len__` |
| 06 | [Properties](006-property_setter_getter.py) | `@property`, setters, deleters, derived attributes |
| 07 | [Encapsulation](007-encapsulation.py) | Naming conventions, name mangling, controlled access |
| 08 | [Abstract Classes](008-abstract_classes.py) | `ABC`, `@abstractmethod`, contracts |
| 09 | [Composition](009-composition.py) | HAS-A relationships, delegation |
| 10 | [Polymorphism](010-polymorphism.py) | Duck typing, common behavior, flexible interfaces |
| 11 | [SOLID Principles](011-solid_principles.py) | SRP, OCP, LSP, ISP, DIP |
| 12 | [Design Patterns](012-design_patterns.py) | Factory, Strategy, Observer |

## Getting started

### Requirements
- Python 3.10 or newer
- No third-party runtime dependencies

Clone the repository:

```bash
git clone https://github.com/cavusogluercument/kodryva.git
cd kodryva
```

Run a lesson independently:

```bash
python 001-class_instance.py
python 008-abstract_classes.py
python 012-design_patterns.py
```

On Windows, use `py` instead of `python` if needed.

## Recommended learning routine

1. Read the explanation and identify the English terminology.
2. Run the example and inspect its output.
3. Predict what will happen after changing an input.
4. Modify the code and add one feature of your own.
5. Explain *why* the behavior occurs — do not only memorize syntax.

## Tests and continuous integration

The test suite verifies all 12 lessons are present, compile, and run as standalone scripts; it also checks the Employee Management capstone and browser playground assets.

Run locally:

```bash
python -m unittest discover -s tests -v
```

GitHub Actions runs the suite on pushes and pull requests with Python 3.10, 3.11, 3.12 and 3.13.

## 50-stage Python OOP curriculum

The browser Academy now includes five interactive worlds and 50 guided stages, each with lesson content, starter code, automated coding checks and a knowledge quiz. It also retains five separate gamified practice missions. Browser-level checks cover all 50 stages, capstone completion, local progress persistence and mobile layout. See [the Academy guide](playground/README.md) and [curriculum](playground/CURRICULUM.md).

## Browser screenshots

All 59 screenshots were verified against the Kodryva Chromium CI capture. The desktop and mobile overview images show the current brand; unchanged stage and module crops retain their original file hashes. New CI screenshots are available as workflow artifacts; CI no longer commits them automatically.

| Academy home | 50-stage curriculum (desktop) | 50-stage curriculum (mobile) |
|---|---|---|
| ![Academy home](docs/screenshots/academy-home-desktop.png) | ![Desktop curriculum](docs/screenshots/academy-curriculum-desktop.png) | ![Mobile curriculum](docs/screenshots/academy-curriculum-mobile.png) |

## Visual learning resources

- [50-stage learning roadmap](docs/diagrams/academy-roadmap.md)
- [OOP relationship diagrams: inheritance, composition, aggregation, polymorphism and dependency injection](docs/diagrams/oop-relationships.md)

These diagrams complement the interactive lesson content and the real browser screenshots below.

## Complete module and stage screenshot gallery

The browser CI captures the five curriculum worlds and all 50 individual stage panels from the running Chromium browser. These are real application screenshots, not illustrative mockups.

- [Five curriculum world screenshots](https://github.com/cavusogluercument/kodryva/tree/main/docs/screenshots/modules)
- [All 50 stage screenshots](https://github.com/cavusogluercument/kodryva/tree/main/docs/screenshots/stages)
- [Academy overview screenshots](docs/screenshots/)

## Interactive browser lab

- [Kodryva](playground/README.md) — complete 50 interactive learning stages and five additional gamified coding missions in your browser with Pyodide. Requires an internet connection to load the runtime.

## Practice and diagrams

- [OOP practice exercises](exercises/README.md) — beginner, intermediate and advanced tasks
- [UML class relationships](docs/class-relationships.md) — inheritance, composition and dependency diagrams

## Independent practice and further learning

- [Five module projects and revision guide](projects/MODULE_PROJECTS.md)
- [Employee Management capstone](projects/employee_management/README.md) — a layered, tested application combining the OOP concepts
- More advanced topics: protocols, dataclasses, mixins, dependency injection and testing

## Contribution

Corrections and beginner-friendly examples are welcome. Keep examples focused, runnable, well explained and compatible with Python 3.10+.

## License

Distributed under the MIT License. See [LICENSE](LICENSE).

---

**Author:** [Ercüment Çavuşoğlu](https://github.com/cavusogluercument)

## Student dashboard

The browser academy includes per-world completion meters, achievement badges, a next-stage recommendation, resume navigation, and a downloadable self-issued text completion record after all 50 stages and five missions. Progress uses the existing local storage keys and optional cloud sync. Existing users on the same browser origin retain their local progress; cloud users can sign in to synchronize. A different origin needs a fresh local session. The record is not an accredited certificate.

![Student dashboard](docs/screenshots/academy-dashboard.png)

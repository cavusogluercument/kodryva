"""Smoke tests for all standalone OOP lessons."""

from pathlib import Path
import subprocess
import sys
import unittest


ROOT = Path(__file__).resolve().parents[1]
EXPECTED_LESSONS = [
    "001-class_instance.py",
    "002-class_variables.py",
    "003-methods.py",
    "004-inherit.py",
    "005-dunder_method.py",
    "006-property_setter_getter.py",
    "007-encapsulation.py",
    "008-abstract_classes.py",
    "009-composition.py",
    "010-polymorphism.py",
    "011-solid_principles.py",
    "012-design_patterns.py",
]
LESSONS = sorted(ROOT.glob("[0-9][0-9][0-9]-*.py"))


class LessonSmokeTests(unittest.TestCase):
    def test_all_lessons_are_present(self):
        self.assertEqual([path.name for path in LESSONS], EXPECTED_LESSONS)

    def test_each_lesson_compiles(self):
        for lesson in LESSONS:
            with self.subTest(lesson=lesson.name):
                compile(lesson.read_text(encoding="utf-8"), str(lesson), "exec")

    def test_each_lesson_runs_without_error(self):
        for lesson in LESSONS:
            with self.subTest(lesson=lesson.name):
                result = subprocess.run(
                    [sys.executable, str(lesson)],
                    cwd=ROOT,
                    capture_output=True,
                    text=True,
                    timeout=15,
                    check=False,
                )
                self.assertEqual(
                    result.returncode,
                    0,
                    msg=f"{lesson.name} failed.\nSTDOUT:\n{result.stdout}\nSTDERR:\n{result.stderr}",
                )


if __name__ == "__main__":
    unittest.main()

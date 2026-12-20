"""Lesson 10 — Polymorphism / Çok biçimlilik.

Different objects can respond to the same operation in their own way.
Python often enables this through duck typing: behavior matters more than
a shared parent class.
"""


class PDFReport:
    def export(self) -> str:
        return "Exported report as PDF."


class CSVReport:
    def export(self) -> str:
        return "Exported report as CSV."


class HTMLReport:
    def export(self) -> str:
        return "Exported report as HTML."


def export_report(report: object) -> None:
    # The function relies on the object's behavior, not its concrete type.
    exporter = getattr(report, "export", None)
    if not callable(exporter):
        raise TypeError("Report must provide an export() method.")
    print(exporter())


if __name__ == "__main__":
    for report in (PDFReport(), CSVReport(), HTMLReport()):
        export_report(report)

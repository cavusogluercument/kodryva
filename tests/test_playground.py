"""Static integrity checks for the Kodryva playground."""

from pathlib import Path
import ast
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
PLAYGROUND = ROOT / "playground"


class PlaygroundTests(unittest.TestCase):
    def test_required_assets_exist(self):
        for name in ("index.html", "styles.css", "app.js", "README.md", "curriculum.js", "stage-lessons.js", "stage-challenges.js"):
            with self.subTest(asset=name):
                self.assertTrue((PLAYGROUND / name).is_file())

    def test_html_wires_editor_and_academy_controls(self):
        html = (PLAYGROUND / "index.html").read_text(encoding="utf-8")
        for element_id in (
            "lesson-select", "code-editor", "run-button", "reset-button",
            "clear-button", "output", "runtime-status", "level-name",
            "xp-total", "mission-total", "xp-progress", "completion-rate",
            "feedback", "mission-status", "quiz-panel", "quiz-question",
            "quiz-options", "quiz-submit", "quiz-feedback",
        ):
            with self.subTest(element_id=element_id):
                self.assertIn(f'id="{element_id}"', html)

    def test_five_missions_have_starter_code_and_checks(self):
        app = (PLAYGROUND / "app.js").read_text(encoding="utf-8")
        for key in ("classes:", "inheritance:", "composition:", "polymorphism:", "encapsulation:"):
            with self.subTest(mission=key):
                self.assertIn(key, app)
        self.assertEqual(app.count("check: 'assert "), 5)

    def test_all_mission_validator_expressions_are_valid_python(self):
        app = (PLAYGROUND / "app.js").read_text(encoding="utf-8")
        js_literals = re.findall(r"check:\s*('(?:\\.|[^'])*')", app)
        self.assertEqual(len(js_literals), 5)
        for index, js_literal in enumerate(js_literals, start=1):
            with self.subTest(mission=index):
                python_check = ast.literal_eval(js_literal)
                compile(python_check, f"<mission-{index}-validator>", "exec")

    def test_each_mission_has_a_concept_quiz(self):
        app = (PLAYGROUND / "app.js").read_text(encoding="utf-8")
        self.assertIn("const quizzes = {", app)
        quiz_block = app.split("const quizzes = {", 1)[1].split("\n};", 1)[0]
        self.assertEqual(quiz_block.count("explanation:"), 5)
        self.assertIn("function submitQuiz()", app)

    def test_xp_requires_both_code_and_quiz_completion(self):
        app = (PLAYGROUND / "app.js").read_text(encoding="utf-8")
        self.assertIn("codePassedFor = key", app)
        self.assertIn("document.querySelector(\"#quiz-submit\").addEventListener", app)
        self.assertIn("progress.completed.push(key)", app)
        self.assertIn("submitQuiz()", app)

    def test_fifty_stage_curriculum_assets_exist(self):
        self.assertTrue((PLAYGROUND / "curriculum.js").is_file())
        self.assertTrue((PLAYGROUND / "CURRICULUM.md").is_file())

    def test_curriculum_contains_five_worlds_and_fifty_stages(self):
        curriculum = (PLAYGROUND / "curriculum.js").read_text(encoding="utf-8")
        self.assertEqual(curriculum.count('"number":'), 50)
        self.assertIn("Python Foundations", curriculum)
        self.assertIn("Architecture and Projects", curriculum)

    def test_curriculum_ui_is_connected(self):
        html = (PLAYGROUND / "index.html").read_text(encoding="utf-8")
        app = (PLAYGROUND / "app.js").read_text(encoding="utf-8")
        self.assertIn('src="curriculum.js"', html)
        self.assertIn('id="stage-list"', html)
        self.assertIn("function renderCurriculum()", app)
        self.assertIn("function openRelatedLab()", app)

    def test_first_world_has_ten_complete_lessons(self):
        lessons = (PLAYGROUND / "stage-lessons.js").read_text(encoding="utf-8")
        self.assertEqual(lessons.count('"n":'), 50)
        self.assertIn("window.OOP_STAGE_LESSONS", lessons)
        self.assertIn("Working with files", lessons)
        self.assertIn("Your first class", lessons)
        self.assertIn("String representations", lessons)

    def test_stage_lesson_ui_and_progress_are_wired(self):
        html = (PLAYGROUND / "index.html").read_text(encoding="utf-8")
        app = (PLAYGROUND / "app.js").read_text(encoding="utf-8")
        self.assertIn('src="stage-lessons.js"', html)
        self.assertIn('id="lesson-explanation"', html)
        self.assertIn("function checkStageLesson()", app)
        self.assertIn("function completeStageLesson()", app)
        self.assertIn("python-oop-academy-stage-progress-v1", app)

    def test_first_ten_stage_coding_challenges_exist(self):
        challenges = (PLAYGROUND / "stage-challenges.js").read_text(encoding="utf-8")
        self.assertEqual(challenges.count('"n":'), 50)
        self.assertEqual(challenges.count('"check":'), 50)
        self.assertIn('"validateOnly": true', challenges)

    def test_class_design_world_has_ten_lessons_and_coding_challenges(self):
        lessons = (PLAYGROUND / "stage-lessons.js").read_text(encoding="utf-8")
        challenges = (PLAYGROUND / "stage-challenges.js").read_text(encoding="utf-8")
        for stage_number in range(11, 21):
            with self.subTest(stage=stage_number):
                self.assertIn(f'"n": {stage_number}', lessons)
                self.assertIn(f'"n": {stage_number}', challenges)
        self.assertIn("classmethod", lessons)
        self.assertIn("staticmethod", lessons)
        self.assertIn("Properties", lessons)
        self.assertIn("__repr__", lessons)

    def test_stage_coding_challenge_controls_are_wired(self):
        html = (PLAYGROUND / "index.html").read_text(encoding="utf-8")
        app = (PLAYGROUND / "app.js").read_text(encoding="utf-8")
        self.assertIn('src="stage-challenges.js"', html)
        self.assertIn('id="load-stage-challenge"', html)
        self.assertIn('id="run-stage-challenge"', html)
        self.assertIn("async function runStageChallenge()", app)
        self.assertIn("stageQuizPassed && stageChallengePassed", app)

    def test_object_relationships_world_has_ten_lessons_and_challenges(self):
        lessons = (PLAYGROUND / "stage-lessons.js").read_text(encoding="utf-8")
        challenges = (PLAYGROUND / "stage-challenges.js").read_text(encoding="utf-8")
        for stage_number in range(21, 31):
            with self.subTest(stage=stage_number):
                self.assertIn(f'"n": {stage_number}', lessons)
                self.assertIn(f'"n": {stage_number}', challenges)
        for topic in ("Inheritance basics", "Method overriding", "Composition", "Aggregation", "Polymorphism", "Duck typing", "Abstract base classes", "Protocols and interfaces"):
            self.assertIn(topic, lessons)

    def test_advanced_oop_world_has_ten_lessons_and_challenges(self):
        lessons = (PLAYGROUND / "stage-lessons.js").read_text(encoding="utf-8")
        challenges = (PLAYGROUND / "stage-challenges.js").read_text(encoding="utf-8")
        for stage_number in range(31, 41):
            with self.subTest(stage=stage_number):
                self.assertIn(f'"n": {stage_number}', lessons)
                self.assertIn(f'"n": {stage_number}', challenges)
        for topic in ("Dataclasses", "Enums", "Operator overloading", "Generators", "Context managers", "Descriptors", "Mixins", "Testing OOP code"):
            self.assertIn(topic, lessons)

    def test_architecture_and_projects_world_has_ten_lessons_and_challenges(self):
        lessons = (PLAYGROUND / "stage-lessons.js").read_text(encoding="utf-8")
        challenges = (PLAYGROUND / "stage-challenges.js").read_text(encoding="utf-8")
        for stage_number in range(41, 51):
            with self.subTest(stage=stage_number):
                self.assertIn(f'"n": {stage_number}', lessons)
                self.assertIn(f'"n": {stage_number}', challenges)
        for topic in ("SOLID principles", "Dependency injection", "Repository pattern", "Service layer", "Domain modeling", "Logging and observability", "Configuration and environment", "Capstone: E-commerce domain"):
            self.assertIn(topic, lessons)

    def test_stage_challenge_results_are_invalidated_when_code_changes(self):
        app = (PLAYGROUND / "app.js").read_text(encoding="utf-8")
        self.assertIn("editor.setRangeText", app)
        self.assertIn("stageChallengePassed = false", app)
        self.assertIn("editor.value === sourceSnapshot", app)
        self.assertIn("stageQuizPassed = false;", app)

    def test_stage_completion_reports_storage_failure_truthfully(self):
        app = (PLAYGROUND / "app.js").read_text(encoding="utf-8")
        self.assertIn("Browser storage is unavailable, so progress will not persist after reload.", app)
        self.assertIn('"Stage completed!" + saveMessage', app)

    def test_progress_is_persisted_locally(self):
        app = (PLAYGROUND / "app.js").read_text(encoding="utf-8")
        self.assertIn("localStorage.getItem", app)
        self.assertIn("localStorage.setItem", app)
        self.assertIn("python-oop-academy-progress-v1", app)

    def test_output_is_written_as_text_not_html(self):
        app = (PLAYGROUND / "app.js").read_text(encoding="utf-8")
        self.assertIn("output.textContent", app)
        self.assertNotIn("output.innerHTML", app)

    def test_runtime_is_loaded_from_pinned_pyodide_version(self):
        app = (PLAYGROUND / "app.js").read_text(encoding="utf-8")
        self.assertIn("v0.27.7", app)

    def test_each_run_uses_a_fresh_python_namespace(self):
        app = (PLAYGROUND / "app.js").read_text(encoding="utf-8")
        self.assertIn("const namespace = pyodide.toPy({})", app)
        self.assertIn("{ globals: namespace, locals: namespace }", app)
        self.assertIn("namespace.destroy()", app)

    def test_academy_has_three_progression_ranks(self):
        app = (PLAYGROUND / "app.js").read_text(encoding="utf-8")
        for rank in ("OOP Novice", "OOP Apprentice", "OOP Practitioner"):
            with self.subTest(rank=rank):
                self.assertIn(rank, app)

    def test_optional_cloud_account_assets_are_wired(self):
        html = (PLAYGROUND / "index.html").read_text(encoding="utf-8")
        account = (PLAYGROUND / "account.js").read_text(encoding="utf-8")
        config = (PLAYGROUND / "supabase-config.example.js").read_text(encoding="utf-8")
        schema = (ROOT / "supabase" / "schema.sql").read_text(encoding="utf-8")
        self.assertIn('src="account.js"', html)
        self.assertIn("signUp", account)
        self.assertIn("signInWithPassword", account)
        self.assertIn("academy_progress", account)
        self.assertIn("anonKey", config)
        self.assertIn("enable row level security", schema.lower())
        self.assertIn("auth.uid()", schema)

    def test_playwright_browser_smoke_is_part_of_ci(self):
        workflow = (ROOT / ".github" / "workflows" / "ci.yml").read_text(encoding="utf-8")
        browser_test = (ROOT / "tests" / "browser-smoke.mjs").read_text(encoding="utf-8")
        self.assertIn("browser-smoke:", workflow)
        self.assertIn("node tests/browser-smoke.mjs", workflow)
        self.assertIn("worldIndex", browser_test)
        self.assertIn("checkedStages !== 50", browser_test)
        self.assertIn("academy-home-desktop.png", browser_test)
        self.assertIn("academy-curriculum-desktop.png", browser_test)
        self.assertIn("academy-curriculum-mobile.png", browser_test)
        self.assertIn('fs.mkdir("artifacts"', browser_test)
        self.assertIn("localStorage", browser_test)

    def test_database_rejects_unknown_or_out_of_range_progress(self):
        schema = (ROOT / "supabase" / "schema.sql").read_text(encoding="utf-8")
        self.assertIn("academy_progress_missions_valid", schema)
        self.assertIn("academy_progress_stages_valid", schema)
        self.assertIn("cardinality(missions) <= 5", schema)
        self.assertIn("cardinality(stages) <= 50", schema)
        self.assertIn("missions <@", schema)
        self.assertIn("stages <@", schema)
        self.assertIn("array_position(stages, null) is null", schema)

    def test_cloud_progress_merges_without_dropping_local_completions(self):
        app = (PLAYGROUND / "app.js").read_text(encoding="utf-8")
        account = (PLAYGROUND / "account.js").read_text(encoding="utf-8")
        self.assertIn("new Set([...progress.completed, ...remoteMissions])", app)
        self.assertIn("new Set([...completedStages, ...remoteStages])", app)
        self.assertIn(".upsert(", account)
        self.assertIn("onConflict: \"user_id\"", account)

    def test_xp_is_awarded_only_for_first_completion(self):
        app = (PLAYGROUND / "app.js").read_text(encoding="utf-8")
        self.assertIn("progress.completed.includes(key)", app)
        self.assertIn("XP_PER_MISSION = 20", app)


if __name__ == "__main__":
    unittest.main()

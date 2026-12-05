
import unittest

from scripts.lab_metrics import (
    ratio,
    confusion_matrix,
    calculate_metrics,
    optional_bool,
    build_report
)


class TestLabMetrics(unittest.TestCase):

    def test_confusion_matrix(self):
        pairs = [
            (True, True),
            (True, False),
            (False, True),
            (False, False)
        ]

        self.assertEqual(
            confusion_matrix(pairs),
            {"TP": 1, "FP": 1, "TN": 1, "FN": 1}
        )

    def test_baseline_metrics(self):
        result = calculate_metrics({
            "TP": 2, "FP": 1, "TN": 1, "FN": 0
        })

        self.assertEqual(result["precision_pct"], 66.67)
        self.assertEqual(result["recall_pct"], 100)
        self.assertEqual(result["accuracy_pct"], 75)
        self.assertEqual(result["f1_pct"], 80)
        self.assertEqual(result["false_positive_rate_pct"], 50)

    def test_perfect_detection(self):
        result = calculate_metrics({
            "TP": 2, "FP": 0, "TN": 2, "FN": 0
        })

        self.assertEqual(result["precision_pct"], 100)
        self.assertEqual(result["recall_pct"], 100)
        self.assertEqual(result["false_positive_rate_pct"], 0)

    def test_zero_denominator(self):
        self.assertIsNone(ratio(0, 0))

    def test_optional_boolean(self):
        self.assertIsNone(optional_bool(""))
        self.assertTrue(optional_bool("true"))
        self.assertFalse(optional_bool("false"))

        with self.assertRaises(ValueError):
            optional_bool("invalid")

    def test_prevention_calculation(self):
        pairs = [
            (True, True),
            (True, False),
            (False, False),
            (False, True)
        ]

        result = calculate_metrics(confusion_matrix(pairs))

        self.assertEqual(result["recall_pct"], 50)
        self.assertEqual(result["false_positive_rate_pct"], 50)

    def test_real_experiment_report(self):
        report = build_report(
            "evidence/lab25/experiments.csv"
        )

        self.assertEqual(report["baseline"]["total_alerts"], 6)
        self.assertEqual(report["tuned"]["total_alerts"], 4)

        self.assertEqual(
            report["baseline"]["detection"]["precision_pct"],
            66.67
        )

        self.assertEqual(
            report["tuned"]["detection"]["precision_pct"],
            100
        )

        self.assertIsNone(report["baseline"]["prevention"])
        self.assertIsNone(report["tuned"]["prevention"])


if __name__ == "__main__":
    unittest.main()

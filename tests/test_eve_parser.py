
import json
import tempfile
import unittest
from pathlib import Path

from scripts.eve_parser import normalize, parse_file


class TestEveParser(unittest.TestCase):

    def test_alert(self):
        event = {
            "event_type": "alert",
            "src_ip": "192.168.56.10",
            "alert": {
                "signature_id": 1000131,
                "signature": "Test alert",
                "action": "allowed"
            }
        }

        result = normalize(event)

        self.assertEqual(result["sid"], 1000131)
        self.assertEqual(result["action"], "allowed")

    def test_flow(self):
        result = normalize({
            "event_type": "flow",
            "proto": "TCP"
        })

        self.assertEqual(result["event_type"], "flow")
        self.assertIsNone(result["sid"])

    def test_missing_fields(self):
        result = normalize({})

        self.assertIsNone(result["timestamp"])
        self.assertIsNone(result["src_ip"])
        self.assertIsNone(result["sid"])
        self.assertIsNone(result["action"])

    def test_blocked_event(self):
        result = normalize({
            "event_type": "alert",
            "alert": {
                "signature_id": 1000001,
                "action": "blocked"
            },
            "verdict": {"action": "drop"}
        })

        self.assertEqual(result["action"], "blocked")
        self.assertEqual(result["verdict"], "drop")

    def test_invalid_optional_objects(self):
        result = normalize({
            "alert": None,
            "verdict": "invalid"
        })

        self.assertIsNone(result["sid"])
        self.assertIsNone(result["verdict"])

    def test_mixed_records(self):
        with tempfile.TemporaryDirectory() as directory:
            source = Path(directory) / "input.json"
            output = Path(directory) / "output.jsonl"

            source.write_text(
                '{"event_type":"alert"}\n'
                '{"event_type":"flow"}\n'
                '{"event_type":"ssh"}\n'
                'invalid JSON\n'
                '[]\n'
                '\n'
                '{}\n',
                encoding="utf-8"
            )

            summary = parse_file(source, output)

            self.assertEqual(summary["valid_records"], 4)
            self.assertEqual(summary["malformed_records"], 2)
            self.assertEqual(summary["blank_lines"], 1)

            records = [
                json.loads(line)
                for line in output.read_text(
                    encoding="utf-8"
                ).splitlines()
            ]

            self.assertEqual(len(records), 4)

    def test_same_input_output(self):
        with tempfile.TemporaryDirectory() as directory:
            source = Path(directory) / "input.json"
            source.write_text("{}", encoding="utf-8")

            with self.assertRaises(ValueError):
                parse_file(source, source)


if __name__ == "__main__":
    unittest.main()

import unittest

from backend.voice import LANGUAGES, interpret_command, normalize_text


class VoiceArchitectureTests(unittest.TestCase):
    def test_exactly_scheduled_languages_are_registered(self):
        self.assertEqual(len(LANGUAGES), 22)
        names = {language["name"] for language in LANGUAGES}
        self.assertIn("Bodo", names)
        self.assertIn("Manipuri (Meitei)", names)
        self.assertIn("Urdu", names)

    def test_no_language_is_marked_tested_by_default(self):
        self.assertFalse(
            any(language["speech"] == "tested" for language in LANGUAGES)
        )

    def test_kashmiri_and_urdu_are_rtl(self):
        by_name = {language["name"]: language for language in LANGUAGES}
        self.assertEqual(by_name["Kashmiri"]["direction"], "rtl")
        self.assertEqual(by_name["Urdu"]["direction"], "rtl")

    def test_indic_digits_are_normalized(self):
        self.assertEqual(normalize_text("५ packets २५०"), "5 packets 250")

    def test_native_and_codeswitched_sales_are_code_recognized(self):
        self.assertEqual(
            interpret_command("Aaj 5 rice packets 250 rupees mein bech diye").intent,
            "record_sale",
        )
        self.assertEqual(
            interpret_command("Ivala 5 rice packets 250 rupees ki ammanu").intent,
            "record_sale",
        )

    def test_expense_needs_amount(self):
        parsed = interpret_command("Paid 1500 rupees electricity bill")
        self.assertEqual(parsed.intent, "record_expense")
        self.assertEqual(parsed.amount, 1500)
        self.assertFalse(parsed.uncertain)

    def test_unknown_command_is_uncertain(self):
        parsed = interpret_command("hello there")
        self.assertIsNone(parsed.intent)
        self.assertTrue(parsed.uncertain)

    def test_sale_total_must_match_catalog_price(self):
        parsed = interpret_command("Sell 1 rice for 1 rupee")
        self.assertEqual(parsed.intent, "record_sale")
        self.assertTrue(parsed.amount_mismatch)
        self.assertTrue(parsed.uncertain)


if __name__ == "__main__":
    unittest.main()

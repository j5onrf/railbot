import unittest
from kv_planner import calc_kv_mib, within_cap

class TestKV(unittest.TestCase):
    def test_zero_tokens(self):
        self.assertAlmostEqual(calc_kv_mib(0, "f16"), 0.0)
        self.assertTrue(within_cap(0.0))

    def test_negative_tokens(self):
        with self.assertRaises(ValueError):
            calc_kv_mib(-1, "f16")

    def test_unknown_precision(self):
        with self.assertRaises(ValueError):
            calc_kv_mib(2048, "bf16")

    def test_exact_500_boundary(self):
        mib = calc_kv_mib(20480, "f16")
        self.assertAlmostEqual(mib, 500.0)
        self.assertTrue(within_cap(mib))  # 500 == cap passes

    def test_8192(self):
        mib = calc_kv_mib(8192, "f16")
        self.assertAlmostEqual(mib, 200.0)
        self.assertTrue(within_cap(mib))

    def test_32768_exceeds_cap(self):
        mib = calc_kv_mib(32768, "f16")
        self.assertAlmostEqual(mib, 800.0)
        self.assertFalse(within_cap(mib))

if __name__ == "__main__":
    unittest.main()
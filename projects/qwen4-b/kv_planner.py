"""KV cache size planner: MiB from context length + precision, with 500 MiB cap check."""

KIB_PER_TOKEN = {
    "f16": 25.0,
    "q8_0": 12.5,
    "q4_0": 6.25,
}

CAP_MIB = 500.0


def validate_tokens(tokens):
    if not isinstance(tokens, int) or isinstance(tokens, bool):
        raise ValueError("tokens must be int")
    if tokens < 0:
        raise ValueError("tokens must be >= 0")
    return tokens


def validate_precision(precision):
    if not isinstance(precision, str):
        raise ValueError("precision must be str")
    key = precision.lower()
    if key not in KIB_PER_TOKEN:
        raise ValueError("unknown precision: %r" % precision)
    return key


def calc_kv_mib(tokens, precision):
    validate_tokens(tokens)
    key = validate_precision(precision)
    return tokens * KIB_PER_TOKEN[key] / 1024.0


def within_cap(mib, cap=CAP_MIB):
    return mib <= cap
#!/usr/bin/env python3
"""KV cache MiB for llama.cpp-ish block quant: f16 = 25 KiB/tok, q8_0 = half."""

KV_PER_TOK_KIB = {"f16": 25.0, "q8_0": 25.0 / 2}
CONTEXTS = (8192, 32768)


def kv_mib(ctx: int, quant: str) -> float:
    return ctx * KV_PER_TOK_KIB[quant] / 1024.0


def main() -> None:
    for ctx in CONTEXTS:
        for quant in KV_PER_TOK_KIB:
            print(f"ctx={ctx:>5} {quant:>4} -> {kv_mib(ctx, quant):8.2f} MiB")
    limit = 512.0
    f16_32k = kv_mib(32768, "f16")
    print(f"32768 f16 = {f16_32k:.2f} MiB, exceeds {limit:.0f} MiB: {f16_32k > limit}")


if __name__ == "__main__":
    main()
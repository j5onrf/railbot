# Setup

- **yt (CPU-only):** `ikawrakow/ik_llama.cpp` (`~/ik_llama.cpp/build/bin/llama-server`) with AVX-512 VNNI repacking (`-rtr`), 6–8 physical cores pinned (capped at `3.0 GHz` chill mode). **Dual-channel DDR4** RAM bandwidth is the bottleneck, not CPU. Adapters: enabled for low bit quant.

  | Model | Script | Notes |
  |---|---|---|
  | Swift-Qwen4-35B-A3B NanoPlus-V3 | `qwen4-ik.sh` | `-dple -rtr` + MTP (`n_max=1`), ~18.2–22.3 t/s (DDR4) |
  | Uni-Merge-Qwen4-35B-A3B NanoPlus-V3 | `uni-merge-ablit-ik.sh` | `-dple -rtr -ger` + MTP (`n_max=1`), ~18.5–22.5 t/s (DDR4) |

- **DDR5 estimate (unmeasured):** Dual-channel DDR5-5600/6000 has ~1.75–1.88× theoretical peak bandwidth over DDR4-3200 (`~89.6–96` vs `~51.2 GB/s`). Scaling by realistic sustained bandwidth (~1.5–1.8×) puts decode at roughly **~28–36 t/s est.** — whether CPU clock matters more on DDR5 is untested.

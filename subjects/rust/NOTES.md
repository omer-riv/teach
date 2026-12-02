# Notes

## About the learner
- Lots of C and C++ experience. Explain Rust by contrast with C++ (move semantics, RAII, templates, UB). Don't explain pointers, the heap, or systems basics.
- Wants Rust for work: eBPF and "exploit patching" in a security product. Still to ask: what exploit patching means in their product (virtual patching with eBPF hooks? hot-patching binaries? fixing vulnerable code?), how much eBPF they already know, and whether the team uses Aya or libbpf-rs.
- Studies on a phone in 5–10 minute sessions; has a laptop for occasional hands-on sessions.
- Every Rust snippet carries `data-expect="ok|panic|E0xxx"` and is checked with `node scripts/check-rust-snippets.mjs` (needs rustc) before publishing. Snippets get "Run in Playground" links (assets/playground.js). Keep code lines ≤ ~37 characters so they fit a phone without scrolling.

## Curriculum (mirrors index.html; update both together)
Part A: Rust for a C++ programmer (phone)
- A1 Moves are destructive: move, Copy, clone, drop  ← lesson 0001
- A2 Borrowing: &T and &mut T, aliasing XOR mutation  ← lesson 0002
- A3 Lifetimes: dangling refs, 'a, elision, structs with refs, &str  ← lesson 0003
- A4 Enums, Option, Result, match, `?`, panics  ← lesson 0004
- A5 Traits, bounds, monomorphization, dyn/fat pointers, derive, orphan rule  ← lesson 0005
- A6 Bytes and slices: parsing untrusted input without out-of-bounds reads
- A7 unsafe, raw pointers and FFI: the safety contract
- A8 Cargo, crates, modules, features
Part B: eBPF in Rust with Aya (laptop for hands-on)
- B1 Aya project layout: kernel crate (no_std) + user-space crate + shared types
- B2 First program loaded and attached
- B3 Maps and ring buffers: events to user space
- B4 Writing for the verifier: no heap, ~512-byte stack, no panics
- B5 LSM programs: denying an operation
Part C: Exploit patching
- C1 Which bug classes safe Rust removes, and which it doesn't (logic, integer overflow, unsafe)
- C2 A virtual patch: detect/block a known exploit path with eBPF
(Part C to be reshaped once the user explains what exploit patching means for them.)

## Session log
- 2026-12-02: Mission interview (work: eBPF + exploit patching; phone + laptop; 5–10 min). Published lesson 0001 (moves). Ask how the quiz went.
- 2026-12-02: User asked for the first 5 lessons. Published 0002–0005 (borrowing, lifetimes, enums/Option/Result, traits/generics), each with a spaced warm-up from earlier lessons. No feedback yet on any lesson, and the questions about exploit patching / eBPF depth / Aya are still open.

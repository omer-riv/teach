# Notes

## About the learner
- Lots of C and C++ experience. Explain Rust by contrast with C++ (move semantics, RAII, templates, UB). Don't explain pointers, the heap, or systems basics.
- Wants Rust for work: eBPF and "exploit patching" in a security product. Still to ask: what exploit patching means in their product (virtual patching with eBPF hooks? hot-patching binaries? fixing vulnerable code?), how much eBPF they already know, and whether the team uses Aya or libbpf-rs.
- Studies on a phone in 5–10 minute sessions; has a laptop for occasional hands-on sessions.
- Every code snippet in a lesson is checked with the local `rustc` (edition 2024) before publishing, and gets a "Run in Playground" link (assets/playground.js).

## Curriculum (mirrors index.html; update both together)
Part A: Rust for a C++ programmer (phone)
- A1 Moves are destructive: move, Copy, clone, drop  ← lesson 0001
- A2 Borrowing: &T and &mut T, aliasing XOR mutation
- A3 Lifetimes: why dangling references don't compile
- A4 Enums, Option, Result, match, `?`: no null, no exceptions
- A5 Traits and generics vs templates and virtual functions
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

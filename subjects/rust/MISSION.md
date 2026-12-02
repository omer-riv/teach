# Mission: Rust

## Why
Write Rust at work on a security product: eBPF programs and exploit patching. Coming from years of C and C++, the goal is to be productive and idiomatic in Rust, not to relearn programming.

## Success looks like
- Predict what the borrow checker accepts and rejects, and fix rejected code without fighting it
- Write and load an eBPF program in Rust with Aya (kernel side and user side), and pass events through maps
- Write an LSM/kprobe-style hook that detects or blocks an exploit attempt
- Parse untrusted bytes safely, and know exactly which bug classes safe Rust removes and which remain
- Read and write `unsafe` and FFI code at the C boundary with a clear safety argument

## Constraints
- Strong C and C++ background: teach Rust by contrast with C++, never re-teach general programming or systems concepts
- 5–10 minute lessons on a phone; occasional laptop sessions with cargo and a Linux box for eBPF work (flag these in advance)

## Out of scope (for now)
- Async Rust and web backends
- Embedded/bare-metal and GUI work

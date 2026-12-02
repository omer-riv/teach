# Rust Resources

## Knowledge

- [Book: _The Rust Programming Language_ ("the Book")](https://doc.rust-lang.org/book/)
  The official introduction. Ch. 4 (ownership) is the primary source for moves, Copy and clone. Use for: any core-language topic, as the citable baseline.
- [Course: _Comprehensive Rust_ by Google's Android team](https://google.github.io/comprehensive-rust/)
  A four-day course written for experienced programmers, with C/C++ comparisons, plus deep dives on bare-metal, concurrency and unsafe. Use for: fast, contrast-based explanations and exercises.
- [Reference: `std` docs, e.g. the `Copy` trait](https://doc.rust-lang.org/std/marker/trait.Copy.html)
  Precise semantics ("a simple bit-wise copy", "any type implementing `Drop` can't be `Copy`"). Use for: exact rules a lesson states.
- [Book: _Building eBPF Programs with Aya_](https://aya-rs.dev/book/)
  Pure-Rust eBPF: no runtime dependency on libbpf, BCC or LLVM; CO-RE via BTF; template via `cargo generate https://github.com/aya-rs/aya-template`; needs stable + nightly toolchains and `bpf-linker`. Use for: all of Part B.
- [libbpf-rs](https://github.com/libbpf/libbpf-rs)
  The alternative: a Rust wrapper around C libbpf. Use for: comparison if the user's team is on libbpf.
- [The Rustonomicon](https://doc.rust-lang.org/nomicon/)
  The official guide to unsafe Rust. Use for: lesson A7 and any FFI work.
- [C++ working draft (eel.is/c++draft)](https://eel.is/c++draft/)
  The C++ side of each contrast, e.g. [lib.types.movedfrom] (moved-from = "valid but unspecified") and [vector.modifiers] (reallocation invalidates references). cppreference refuses automated fetches, so cite the draft.
- [Rust Playground](https://play.rust-lang.org/)
  Runs real Rust in a phone browser. Every lesson snippet links here.

## Wisdom (Communities)

- [Rust Users Forum](https://users.rust-lang.org/)
  The official, well-moderated help forum. Use for: "is this idiomatic?" and borrow-checker questions.
- [r/rust](https://www.reddit.com/r/rust/)
  Large, active community. Use for: ecosystem news and opinions.
- Aya community (find the current chat link from aya-rs.dev or the aya-rs GitHub)
  Use for: Aya-specific questions once Part B starts.

## Gaps
- A trusted, current source on eBPF-based virtual patching / exploit mitigation (waiting on what the user's product does).

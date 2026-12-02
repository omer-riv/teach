// "Run in Playground" links for Rust snippets.
//
// Markup:
//   <pre class="code run"><code>fn main() { … }</code></pre>
//       → a "Run in Playground" link is added right after the block.
//   <a class="play" data-play-src="snippet-id">Run it</a>
//       → the link runs the code of the element with id "snippet-id"
//         (use this inside a quiz's hidden explanation, so the answer isn't one tap away).
//
// Snippets must be complete programs with fn main. Links open play.rust-lang.org,
// which runs the code on stable Rust, edition 2024, and works in mobile Safari.

(function () {
    function playgroundUrl(code) {
        return "https://play.rust-lang.org/?version=stable&mode=debug&edition=2024&code=" +
            encodeURIComponent(code.trim() + "\n");
    }

    for (const block of document.querySelectorAll("pre.run")) {
        const link = document.createElement("a");
        link.className = "play";
        link.textContent = "Run in Playground ↗";
        link.href = playgroundUrl(block.textContent);
        link.target = "_blank";
        link.rel = "noopener";
        block.insertAdjacentElement("afterend", link);
    }

    for (const link of document.querySelectorAll("a[data-play-src]")) {
        const source = document.getElementById(link.dataset.playSrc);
        if (!source) continue;
        link.href = playgroundUrl(source.textContent);
        link.target = "_blank";
        link.rel = "noopener";
    }
})();

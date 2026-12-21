// Training-loop labs. Everything is computed live, so the numbers shown are real.
//
// Markup:
//   <div class="loop-lab widget" data-lab-mode="backprop"></div>  <!-- walk forward/loss/backward/step on two chained knobs -->
//   <div class="loop-lab widget" data-lab-mode="batches"></div>   <!-- same data, different batch sizes -->
//
// Uses the .lab-* styles in course.css.

(function () {
    const fmt = (n) => String(Number(n.toFixed(2))).replace("-", "−");

    // ---- Lab 1: one ride through a two-knob chain: km → (× a) → minutes → (× b) → fare ----
    const KM = 2, ACTUAL = 5, LR = 0.01;
    const PHASES = ["Forward", "Loss", "Backward", "Step"];

    function setupBackprop(root) {
        root.innerHTML = `
            <h3>Lab 1: walk the loop</h3>
            <p>One ride: ${KM} km, actual fare $${ACTUAL}. Tap through the four stages, then go round again.</p>
            <ol class="loop-phases">${PHASES.map((p) => `<li>${p}</li>`).join("")}</ol>
            <div class="loop-chain"></div>
            <p class="lab-note" aria-live="polite"></p>
            <div class="drill-row">
                <button type="button" class="primary loop-next"></button>
                <button type="button" class="loop-reset">Reset</button>
            </div>
            <ol class="lab-log"></ol>`;
        const chain = root.querySelector(".loop-chain");
        const note = root.querySelector(".lab-note");
        const next = root.querySelector(".loop-next");
        const log = root.querySelector(".lab-log");
        const phaseItems = [...root.querySelectorAll(".loop-phases li")];
        let a, b, phase, round, v;

        const row = (name, value, grad, knob) => `
            <div class="loop-row${knob ? " knob" : ""}">
                <span>${name}</span>
                <span class="mono">${value === undefined ? "·" : fmt(value)}</span>
                <span class="mono loop-grad">${grad === undefined ? "·" : fmt(grad)}</span>
            </div>`;

        function render() {
            chain.innerHTML = `
                <div class="loop-row loop-head"><span></span><span>value</span><span>gradient</span></div>` +
                row("km", KM) +
                row("knob a (min per km)", a, v.dA, true) +
                row("minutes = a × km", v.minutes, v.dMinutes) +
                row("knob b ($ per min)", b, v.dB, true) +
                row("fare = b × minutes", v.fare, v.dFare) +
                row("loss", v.loss);
            phaseItems.forEach((item, i) => {
                if (i === phase) item.setAttribute("aria-current", "step");
                else item.removeAttribute("aria-current");
            });
            next.textContent = phase === 3 ? "Next: Forward again" : `Next: ${PHASES[phase + 1]}`;
        }

        function advance() {
            phase = (phase + 1) % 4;
            if (phase === 0) {
                round += 1;
                v = { minutes: a * KM };
                v.fare = b * v.minutes;
                note.textContent = `Forward: ${fmt(a)} × ${KM} = ${fmt(v.minutes)} minutes, then ${fmt(b)} × ${fmt(v.minutes)} = a predicted fare of $${fmt(v.fare)}.`;
            } else if (phase === 1) {
                v.loss = (v.fare - ACTUAL) ** 2;
                note.textContent = `Loss: (${fmt(v.fare)} − ${ACTUAL})² = ${fmt(v.loss)}.`;
            } else if (phase === 2) {
                v.dFare = 2 * (v.fare - ACTUAL);
                v.dB = v.dFare * v.minutes;
                v.dMinutes = v.dFare * b;
                v.dA = v.dMinutes * KM;
                note.textContent = `Backward, reading from the bottom up: fare ${fmt(v.dFare)}. ` +
                    `Knob b: ${fmt(v.dFare)} × ${fmt(v.minutes)} = ${fmt(v.dB)}. ` +
                    `Minutes: ${fmt(v.dFare)} × ${fmt(b)} = ${fmt(v.dMinutes)}. ` +
                    `Knob a: ${fmt(v.dMinutes)} × ${KM} = ${fmt(v.dA)}.`;
            } else {
                const oldA = a, oldB = b;
                a -= LR * v.dA;
                b -= LR * v.dB;
                note.textContent = `Step, learning rate ${LR}: a goes ${fmt(oldA)} → ${fmt(a)} and b goes ${fmt(oldB)} → ${fmt(b)}. Both knobs moved at once.`;
                const item = document.createElement("li");
                item.value = round;
                item.textContent = `fare $${fmt(v.fare)}, loss ${fmt(v.loss)}`;
                log.prepend(item);
                while (log.children.length > 5) log.lastElementChild.remove();
            }
            render();
        }

        function reset() {
            a = 3; b = 0.5; phase = -1; round = 0; v = {};
            log.innerHTML = "";
            note.textContent = "Two knobs, one after the other. Predict the fare first.";
            render();
        }
        next.addEventListener("click", advance);
        root.querySelector(".loop-reset").addEventListener("click", reset);
        reset();
    }

    // ---- Lab 2: 40 noisy rides, fare ≈ 2 × km, one knob, three batch sizes ----
    const RIDES = Array.from({ length: 40 }, (_, i) => {
        const km = 1 + (i % 9) * 0.5;
        const noise = 2 * Math.sin(i * 12.9898 + 1);   // fixed pseudo-noise, same data every visit
        return { km, fare: 2 * km + noise };
    });
    const BATCH_SIZES = [1, 8, 40];
    const BATCH_LR = 0.005, START_W = 0.3, MAX_EPOCHS = 4;
    const W = 320, H = 180, PAD = 30, Y_MAX = 45;
    const sx = (rides) => PAD + (rides / (RIDES.length * MAX_EPOCHS)) * (W - PAD - 10);
    const sy = (loss) => H - PAD - (Math.min(loss, Y_MAX) / Y_MAX) * (H - PAD - 12);

    function shuffled(items) {
        const out = [...items];
        for (let i = out.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [out[i], out[j]] = [out[j], out[i]];
        }
        return out;
    }

    function setupBatches(root) {
        const ticks = Array.from({ length: MAX_EPOCHS + 1 }, (_, e) =>
            `<text x="${sx(e * RIDES.length)}" y="${H - PAD + 16}" text-anchor="middle" class="lab-tick">${e}</text>`).join("");
        root.innerHTML = `
            <h3>Lab 2: pick a batch size</h3>
            <p>${RIDES.length} rides. The best <code>w</code> is about 2. Pick a batch size and run one epoch at a time.</p>
            <div class="lab-rates" role="group" aria-label="Batch size">
                ${BATCH_SIZES.map((n) => `<button type="button" data-size="${n}">${n}</button>`).join("")}
            </div>
            <svg viewBox="0 0 ${W} ${H}" class="lab-chart" role="img" aria-label="Loss of each batch as training goes on">
                <line x1="${PAD}" y1="${H - PAD}" x2="${W - 10}" y2="${H - PAD}" class="lab-axis"/>
                <line x1="${PAD}" y1="${H - PAD}" x2="${PAD}" y2="12" class="lab-axis"/>
                ${ticks}
                <text x="${W - 10}" y="${H - 2}" text-anchor="end" class="lab-tick">epochs</text>
                <text x="${PAD + 4}" y="16" class="lab-tick">batch loss</text>
                <polyline class="loop-curve" points=""/>
                <g class="loop-points"></g>
            </svg>
            <div class="lab-readout"></div>
            <div class="drill-row">
                <button type="button" class="primary loop-run">Run 1 epoch</button>
                <button type="button" class="loop-reset">Reset</button>
            </div>
            <p class="lab-note" aria-live="polite"></p>`;
        const rateButtons = [...root.querySelectorAll(".lab-rates button")];
        const run = root.querySelector(".loop-run");
        const note = root.querySelector(".lab-note");
        let size = 8, w, epoch, steps, points;

        function render() {
            rateButtons.forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.size) === size)));
            root.querySelector(".loop-curve").setAttribute("points",
                points.map((p) => `${sx(p.seen).toFixed(1)},${sy(p.loss).toFixed(1)}`).join(" "));
            root.querySelector(".loop-points").innerHTML = size === 1 ? "" : points.map((p) =>
                `<circle cx="${sx(p.seen)}" cy="${sy(p.loss)}" r="3" class="loop-point"/>`).join("");
            root.querySelector(".lab-readout").innerHTML =
                [["epochs", epoch], ["steps", steps], ["knob w", fmt(w)]].map(([label, value]) =>
                    `<div><span class="lab-label">${label}</span><span class="lab-value">${value}</span></div>`).join("");
            run.disabled = epoch >= MAX_EPOCHS;
            const perEpoch = RIDES.length / size;
            note.textContent = epoch >= MAX_EPOCHS
                ? `Done: ${steps} steps from ${MAX_EPOCHS} epochs. Try another batch size and compare w.`
                : `Batch of ${size}: ${RIDES.length} ÷ ${size} = ${perEpoch} step${perEpoch === 1 ? "" : "s"} per epoch.`;
        }
        function reset() { w = START_W; epoch = 0; steps = 0; points = []; render(); }

        run.addEventListener("click", () => {
            if (epoch >= MAX_EPOCHS) return;
            const rides = shuffled(RIDES);
            for (let i = 0; i < rides.length; i += size) {
                const batch = rides.slice(i, i + size);
                let loss = 0, grad = 0;
                for (const { km, fare } of batch) {
                    const error = w * km - fare;
                    loss += error ** 2 / batch.length;
                    grad += 2 * error * km / batch.length;
                }
                points.push({ seen: epoch * RIDES.length + i, loss });
                w -= BATCH_LR * grad;
                steps += 1;
            }
            epoch += 1;
            render();
        });
        rateButtons.forEach((b) => b.addEventListener("click", () => { size = Number(b.dataset.size); reset(); }));
        root.querySelector(".loop-reset").addEventListener("click", reset);
        reset();
    }

    for (const root of document.querySelectorAll(".loop-lab")) {
        (root.dataset.labMode === "batches" ? setupBatches : setupBackprop)(root);
    }
})();

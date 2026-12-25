import React from "react";
import { evidence } from "./evidence";
export function Explorer() {
  const files = [
    [
      "__init__",
      "from ._parser import TOMLDecodeError, load, loads",
      "Import statement → _parser.py · Three imported names share one module.",
    ],
    [
      "_parser",
      "from ._re import ( … )",
      "Import statement → _re.py · A separate import also links _types.py. Function definition → parse_value, lines 703–776.",
    ],
    [
      "_re",
      "match_to_number",
      "Function definition · line 116. The module imports _types.py.",
    ],
    [
      "_types",
      "Key = Tuple[str, ...]",
      "Assignment · no outgoing imports within these four modules.",
    ],
  ];
  return (
    <div className="explorer">
      <details open name="repository">
        <summary>Sample repository · hukkin/tomli @ 43a86ade</summary>
        <p>
          src/tomli/ · Select a file in the import graph. Arrows group repeated
          targets. The parser also imports _types directly.
        </p>
        <div className="sequence">
          <ol className="diagram">
            {files.map(([name, c, n], k) => (
              <li key={name}>
                <button aria-pressed={k === 1} data-note={c + " — " + n}>
                  {name}.py
                </button>
              </li>
            ))}
          </ol>
          <p aria-live="polite">{files[1][1] + " — " + files[1][2]}</p>
        </div>
        <a href={evidence[0].records[8].source}>Snapshot data ↗</a> ·{" "}
        <a href="/tomli-license.txt">Tomli licence</a>
      </details>
      <details name="repository">
        <summary>Sample repository · engineering-museum</summary>
        <p>
          Selected TSX import path from this site. Follow the named imports to
          the module that supplies the exhibit evidence.
        </p>
        <div className="sequence">
          <ol className="diagram">
            {[
              [
                "render.tsx",
                "ImportDeclaration · imports Demo and Research from ./studies. The page renderer selects the appropriate exhibit.",
              ],
              [
                "studies.tsx",
                "ImportDeclaration · imports Explorer and Pipeline from ./exhibits. Demo renders Explorer on the RepoBrain page.",
              ],
              [
                "exhibits.tsx",
                "ImportDeclaration · imports evidence from ./evidence to link the prepared snapshot.",
              ],
            ].map(([file, n], i) => (
              <li key={file}>
                <button aria-pressed={i === 0} data-note={n}>
                  {file}
                </button>
              </li>
            ))}
          </ol>
          <p aria-live="polite">
            ImportDeclaration · imports Demo and Research from ./studies. The
            page renderer selects the appropriate exhibit.
          </p>
        </div>
        <a href="https://github.com/omikagupta/engineering-museum">
          Portfolio source ↗
        </a>
      </details>
    </div>
  );
}
export function Pipeline() {
  const phases = [
    [
      "Align",
      "Use exposure timestamps to align wrist signals with content. The resting interval supplies a personal baseline.",
    ],
    [
      "Clean",
      "Filter motion artefacts and corrupt readings before extracting variability and peak features.",
    ],
    [
      "Fuse",
      "Combine heart, skin conductance, temperature and motion summaries in one feature vector.",
    ],
    [
      "Fit",
      "Logistic regression, SVM and random forest supply predictions for the ensemble.",
    ],
    [
      "Stack",
      "A learned combiner uses base predictions to classify low, moderate or high stress.",
    ],
  ];
  return (
    <div className="sequence">
      <ol className="diagram">
        {phases.map(([s, n], k) => (
          <li key={s}>
            <button data-note={n} aria-pressed={k === 0}>
              {s}
            </button>
          </li>
        ))}
      </ol>
      <p aria-live="polite">{phases[0][1]}</p>
    </div>
  );
}

"""Plot the reported paired OEC differences and unadjusted 95% BCa intervals.

Run python research/plot.py to regenerate paired-effects.svg, or add --check
to verify it. These aggregates cannot reproduce the underlying statistical tests.
"""

import argparse
import csv
from pathlib import Path


HERE = Path(__file__).resolve().parent
LABELS = {"A3": "Iterative retrieval", "A4": "Ensemble", "A5": "Self-refinement"}


def x(score):
    """Map the common scale [-0.02, 0.06] to the axis [152, 760]."""
    return 304 + score * 7600


def plot():
    with (HERE / "workflows.csv").open(encoding="utf-8", newline="") as source:
        rows = {row["workflow"]: row for row in csv.DictReader(source)}

    marks, descriptions = [], []
    for i, (code, name) in enumerate(LABELS.items()):
        row = rows[code]
        lo = float(row["bca_95_lower"])
        effect = float(row["paired_oec_difference_vs_a2"])
        hi = float(row["bca_95_upper"])
        if not -0.02 <= lo <= effect <= hi <= 0.06:
            raise ValueError(f"{code}: check the interval and axis limits")

        interval = f"[{lo:.4f}, {hi:.4f}]".replace("-", "−")
        estimate = f"{effect:+.4f}".replace("-", "−")
        descriptions.append(f"{code} {name}: {estimate}, {interval}.")
        marks.append(f'''    <g transform="translate(0 {96 + 114 * i})">
      <text x="26" y="-35"><tspan font-weight="700">{code}</tspan> {name}</text>
      <text x="348" y="-35" fill="#76ffc8" font-weight="700">{estimate}</text>
      <text x="792" y="-35" text-anchor="end" fill="#d0ece4">{interval}</text>
      <path d="M{x(lo):.2f} 0H{x(hi):.2f} M{x(lo):.2f} -11v22 M{x(hi):.2f} -11v22" stroke="#76ffc8" stroke-width="4"/>
      <circle cx="{x(effect):.2f}" r="11" fill="#76ffc8"/>
    </g>''')

    for tick in (-0.02, 0, 0.02, 0.04, 0.06):
        label = f"{tick:+.2f}".replace("-", "−") if tick else "0"
        marks.append(f'''    <g transform="translate({x(tick):.0f} 365)">
      <path d="M0 0v9" stroke="#9bc7bf" stroke-width="2"/>
      <text y="42" text-anchor="middle" fill="#d0ece4">{label}</text>
    </g>''')

    content = "\n".join(marks)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="820" height="520" viewBox="0 0 820 520"
     role="img" aria-labelledby="title" aria-describedby="description">
  <title id="title">Mean paired OEC score differences from A2, the optimised baseline</title>
  <desc id="description">Points show each workflow minus A2. Bars show unadjusted 95% BCa intervals. {' '.join(descriptions)}</desc>
  <rect width="820" height="520" fill="#05282c"/>
  <g font-family="Helvetica Neue, Arial, sans-serif" font-size="29" fill="#fff">
    <path d="M304 23V365 M152 365H760" stroke="#9bc7bf" stroke-width="2" fill="none"/>
{content}
    <text x="410" y="458" text-anchor="middle" font-weight="700">Mean paired OEC difference from A2</text>
    <text x="410" y="495" text-anchor="middle" fill="#d0ece4">Unadjusted 95% BCa intervals</text>
  </g>
</svg>
'''


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="check the SVG without writing")
    args = parser.parse_args()
    target = HERE / "paired-effects.svg"
    data = plot()
    if args.check:
        if not target.is_file() or target.read_text(encoding="utf-8") != data:
            raise SystemExit("Run python research/plot.py to refresh paired-effects.svg")
    else:
        target.write_bytes(data.encode("utf-8"))

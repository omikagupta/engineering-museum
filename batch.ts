const root = document.getElementById("batch")!;
const payments = [
  ["1042", "8500.00"],
  ["1048", "12450.00"],
  ["1053", "3200.00"],
  ["1054", "50.00"],
];
const settlements = new Map([
  ["1042", "8500.00"],
  ["1048", "12150.00"],
  ["1054", "50.001"],
]);
const raw = document.createElement("pre");
raw.textContent =
  "Payments · ID,INR\n" +
  payments.join("\n") +
  "\n\nSettlements · payment ID,INR\n" +
  [...settlements].join("\n");
const run = document.createElement("button"),
  report = document.createElement("output");
run.textContent = "Reconcile sample ledgers →";
report.setAttribute("aria-live", "polite");
run.onclick = () => {
  report.textContent = payments
    .map(([id, amount]) => {
      const value = settlements.get(id);
      const delta = value
        ? Number(amount.replace(".", "")) - Number(value.replace(".", ""))
        : 0;
      return (
        id +
        "  " +
        (!value
          ? "Missing settlement"
          : !/^\d+\.\d{2}$/.test(value)
            ? "Invalid precision · exclude row"
            : delta
              ? "Short by INR " +
                (delta / 100).toFixed(2) +
                " · compare both rows below"
              : "Matched")
      );
    })
    .join("\n");
};
root.append(raw, run, report);
export {};

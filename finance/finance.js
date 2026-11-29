// Código e comentários técnicos em INGLÊS (Padrão GitHub / Mercado)
const transactions = [
  { id: 1, title: "Monatsbudget", amount: 487.00, type: "income", category: "Basis" },
  { id: 2, title: "Helfen (Meine Mutter)", amount: 65.50, type: "expense", category: "Lebensmittel" },
  { id: 3, title: "Deutschlandticket", amount: 63.00, type: "expense", category: "Verkehr" },
  { id: 4, title: "Kaffee und Snack", amount: 47.00, type: "expense", category: "Freizeit" }
];

function calculateSummary(list) {
  let totalIncome = 0;
  let totalExpenses = 0;

  for (let item of list) {
    if (item.type === "income") {
      totalIncome += item.amount;
    } else if (item.type === "expense") {
      totalExpenses += item.amount;
    }
  }

  const balance = totalIncome - totalExpenses;
  return { totalIncome, totalExpenses, balance };
}

// Exibição final para o usuário em ALEMÃO
const summary = calculateSummary(transactions);
console.log(`Einnahmen: € ${summary.totalIncome.toFixed(2)}`);
console.log(`Ausgaben: € ${summary.totalExpenses.toFixed(2)}`);
console.log(`Aktueller Kontostand: € ${summary.balance.toFixed(2)}`);
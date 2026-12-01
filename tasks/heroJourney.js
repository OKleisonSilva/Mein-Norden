// Módulo: Jornada do Herói (Acompanhamento Visual de Metas)

const heroGoals = [
  {
    id: 1,
    title: "Waveshare ESP32-S3-Touch-AMOLED-1.75",
    category: "Maker & Hardware",
    targetAmountEUR: 45.99,
    currentAmountEUR: 0.0,
    completed: false
  },
  {
    id: 2,
    title: "Concluir Módulo A2.1 na VHS",
    category: "Idioma & Carreira",
    targetAmountEUR: 0.0,
    currentAmountEUR: 0.0,
    completed: false
  }
];

function getProgressPercentage(goal) {
  if (goal.targetAmountEUR === 0) {
    return goal.completed ? 100 : 0;
  }
  const progress = (goal.currentAmountEUR / goal.targetAmountEUR) * 100;
  return Math.min(progress, 100).toFixed(1);
}

// Teste rápido no terminal
heroGoals.forEach((goal) => {
  console.log(`[${goal.category}] ${goal.title} -> Progresso: ${getProgressPercentage(goal)}%`);
});

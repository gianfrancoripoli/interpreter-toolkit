const terms = [
  // INSURANCE
  { en: "Claim", es: "Reclamación", note: "A request for payment under a policy", category: "insurance" },
  { en: "Deductible", es: "Deducible", note: "Amount you pay before insurance kicks in", category: "insurance" },
  { en: "Premium", es: "Prima de seguro", note: "Monthly/yearly cost of the policy", category: "insurance" },
  { en: "Policy", es: "Póliza", note: "The insurance contract", category: "insurance" },
  { en: "Policyholder", es: "Asegurado / Titular de la póliza", note: "", category: "insurance" },
  { en: "Coverage", es: "Cobertura", note: "What the policy covers", category: "insurance" },
  { en: "Liability", es: "Responsabilidad civil", note: "Legal responsibility for damages", category: "insurance" },
  { en: "Adjuster", es: "Ajustador de seguros", note: "Person who evaluates claims", category: "insurance" },
  { en: "Collision coverage", es: "Cobertura por colisión", note: "Covers damage from crashes", category: "insurance" },
  { en: "Comprehensive coverage", es: "Cobertura integral / Cobertura total", note: "Covers non-collision damage (theft, weather)", category: "insurance" },
  { en: "Bodily injury", es: "Lesión corporal", note: "", category: "insurance" },
  { en: "Property damage", es: "Daños a la propiedad", note: "", category: "insurance" },
  { en: "Uninsured motorist", es: "Motorista sin seguro", note: "", category: "insurance" },
  { en: "Roadside assistance", es: "Asistencia en carretera", note: "", category: "insurance" },
  { en: "Beneficiary", es: "Beneficiario", note: "Person who receives the payout", category: "insurance" },
  { en: "Underinsured", es: "Infraasegurado", note: "Not enough coverage for the loss", category: "insurance" },
  { en: "Renewal", es: "Renovación", note: "Extending the policy for another period", category: "insurance" },
  { en: "Cancellation", es: "Cancelación de póliza", note: "", category: "insurance" },
  { en: "Fault", es: "Culpa / Responsabilidad", note: "Who caused the accident", category: "insurance" },
  { en: "Total loss", es: "Pérdida total", note: "Vehicle beyond repair", category: "insurance" },

  // BANKING & FRAUD
  { en: "Fraud", es: "Fraude", note: "Deceptive activity for financial gain", category: "banking" },
  { en: "Dispute", es: "Disputa / Impugnación", note: "Formal challenge to a transaction", category: "banking" },
  { en: "Unauthorized transaction", es: "Transacción no autorizada", note: "A charge you didn't approve", category: "banking" },
  { en: "Chargeback", es: "Contracargo", note: "Reversal of a charge", category: "banking" },
  { en: "Identity theft", es: "Robo de identidad", note: "", category: "banking" },
  { en: "Phishing", es: "Suplantación de identidad / Phishing", note: "Scam to steal personal info", category: "banking" },
  { en: "Account holder", es: "Titular de la cuenta", note: "", category: "banking" },
  { en: "Statement", es: "Estado de cuenta", note: "Monthly record of transactions", category: "banking" },
  { en: "Balance", es: "Saldo", note: "Amount of money in the account", category: "banking" },
  { en: "Overdraft", es: "Sobregiro", note: "Spending more than what's in the account", category: "banking" },
  { en: "Wire transfer", es: "Transferencia bancaria / Transferencia de fondos", note: "", category: "banking" },
  { en: "Direct deposit", es: "Depósito directo", note: "", category: "banking" },
  { en: "Freeze account", es: "Congelar cuenta / Bloquear cuenta", note: "", category: "banking" },
  { en: "Routing number", es: "Número de ruta bancaria", note: "", category: "banking" },
  { en: "Account number", es: "Número de cuenta", note: "", category: "banking" },
  { en: "PIN", es: "NIP (Número de Identificación Personal)", note: "", category: "banking" },
  { en: "Credit card", es: "Tarjeta de crédito", note: "", category: "banking" },
  { en: "Debit card", es: "Tarjeta de débito", note: "", category: "banking" },
  { en: "Suspicious activity", es: "Actividad sospechosa", note: "", category: "banking" },
  { en: "Refund", es: "Reembolso", note: "", category: "banking" },
  { en: "Transaction", es: "Transacción", note: "", category: "banking" },
  { en: "Interest rate", es: "Tasa de interés", note: "", category: "banking" },
  { en: "Minimum payment", es: "Pago mínimo", note: "", category: "banking" },

  // EDUCATION
  { en: "IEP (Individualized Education Program)", es: "PEI (Programa de Educación Individualizada)", note: "Plan for students with special needs", category: "education" },
  { en: "504 Plan", es: "Plan 504", note: "Accommodations for students with disabilities", category: "education" },
  { en: "Enrollment", es: "Inscripción / Matrícula", note: "", category: "education" },
  { en: "Attendance", es: "Asistencia", note: "", category: "education" },
  { en: "Truancy", es: "Ausentismo escolar / Inasistencia injustificada", note: "Unexcused absences", category: "education" },
  { en: "Guardian", es: "Tutor / Guardián legal", note: "Legal caretaker of the student", category: "education" },
  { en: "Principal", es: "Director(a)", note: "", category: "education" },
  { en: "Counselor", es: "Consejero(a) escolar", note: "", category: "education" },
  { en: "Transcript", es: "Expediente académico / Historial académico", note: "", category: "education" },
  { en: "GPA", es: "Promedio académico", note: "Grade Point Average", category: "education" },
  { en: "Suspension", es: "Suspensión", note: "Temporary removal from school", category: "education" },
  { en: "Expulsion", es: "Expulsión", note: "Permanent removal from school", category: "education" },
  { en: "Special education", es: "Educación especial", note: "", category: "education" },
  { en: "Parent-teacher conference", es: "Conferencia de padres y maestros", note: "", category: "education" },
  { en: "Report card", es: "Boletín de calificaciones", note: "", category: "education" },
  { en: "Scholarship", es: "Beca", note: "", category: "education" },
  { en: "Tuition", es: "Matrícula / Colegiatura", note: "", category: "education" },
  { en: "Extracurricular", es: "Actividad extracurricular", note: "", category: "education" },
  { en: "Homework", es: "Tarea", note: "", category: "education" },
  { en: "Grade", es: "Calificación / Grado", note: "", category: "education" },
  { en: "Passing grade", es: "Calificación aprobatoria", note: "", category: "education" },
  { en: "Failing grade", es: "Calificación reprobatoria", note: "", category: "education" },
  { en: "Retention", es: "Retención escolar", note: "Held back a grade", category: "education" },
  { en: "Accommodation", es: "Adaptación / Acomodo", note: "Adjustment made for student needs", category: "education" },
  { en: "Bilingual program", es: "Programa bilingüe", note: "", category: "education" },
  { en: "ESL (English as a Second Language)", es: "Inglés como segundo idioma", note: "", category: "education" },
];

let activeCategory = "all";

function renderResults(query) {
  const container = document.getElementById("results");
  const noResults = document.getElementById("no-results");
  const q = query.toLowerCase().trim();

  const filtered = terms.filter(t => {
    const matchesCategory = activeCategory === "all" || t.category === activeCategory;
    const matchesQuery = q === "" || t.en.toLowerCase().includes(q) || t.es.toLowerCase().includes(q) || t.note.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  container.innerHTML = "";

  if (filtered.length === 0) {
    noResults.style.display = "block";
    return;
  }

  noResults.style.display = "none";

  filtered.forEach(t => {
    const card = document.createElement("div");
    card.className = `card ${t.category}`;
    card.innerHTML = `
      <div class="card-top">
        <span class="english">${highlight(t.en, q)}</span>
        <span class="category-tag">${categoryLabel(t.category)}</span>
      </div>
      <div class="spanish">${highlight(t.es, q)}</div>
      ${t.note ? `<div class="note">${t.note}</div>` : ""}
    `;
    container.appendChild(card);
  });
}

function highlight(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${query})`, "gi");
  return text.replace(regex, `<mark>$1</mark>`);
}

function categoryLabel(cat) {
  const labels = { insurance: "Insurance", banking: "Banking & Fraud", education: "Education" };
  return labels[cat] || cat;
}

document.getElementById("searchBar").addEventListener("input", e => {
  renderResults(e.target.value);
});

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderResults(document.getElementById("searchBar").value);
  });
});

renderResults("");

function Education() {
  return (
    <section className="rounded-lg border border-teal-200 p-4">
      <h2 className="mb-3 border-b border-teal-200 pb-2 text-xl font-bold text-teal-800">
        Освіта
      </h2>

      <div className="space-y-3">
        <div className="rounded-md bg-teal-50 p-3">
          <h3 className="font-semibold text-gray-800">
            Школа №44 імені Тараса Шевченка
          </h3>
          <p className="text-xs font-semibold text-teal-700">2014–2025</p>
          <p className="mt-1 text-sm text-gray-700">Повна загальна середня освіта</p>
        </div>

        <div className="rounded-md bg-teal-50 p-3">
          <h3 className="font-semibold text-gray-800">
            Національний університет «Львівська політехніка»
          </h3>
          <p className="text-xs font-semibold text-teal-700">2026–2029</p>
          <p className="mt-1 text-sm text-gray-700">
            Спеціальність «Кібербезпека та захист інформації»
          </p>
        </div>
      </div>
    </section>
  );
}

export default Education;
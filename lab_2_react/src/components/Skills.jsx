function Skills() {
  return (
    <section className="rounded-lg border border-teal-200 p-3">
      <h2 className="mb-2 border-b border-teal-200 pb-1 text-xl font-bold text-teal-800">
        Навички та вміння
      </h2>

      <div className="mb-3 rounded-md bg-teal-50 p-3">
        <h3 className="mb-1 text-sm font-semibold text-teal-800">Технічні навички</h3>
        <ul className="list-disc space-y-1 pl-5 text-sm text-gray-700">
          <li>Основи аудиту інформаційної безпеки</li>
          <li>Основи програмування (C#, Python, JavaScript)</li>
          <li>Знання нормативно-правового забезпечення кібербезпеки</li>
        </ul>
      </div>

      <div className="rounded-md bg-teal-50 p-3">
        <h3 className="mb-1 text-sm font-semibold text-teal-800">Особисті якості</h3>
        <ul className="list-disc space-y-1 pl-5 text-sm text-gray-700">
          <li>Уміння працювати в команді</li>
          <li>Відповідальність та уважність до деталей</li>
          <li>Здатність швидко опановувати нові технології</li>
        </ul>
      </div>
    </section>
  );
}

export default Skills;
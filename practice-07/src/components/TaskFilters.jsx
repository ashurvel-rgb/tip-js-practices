export default function TaskFilters({ filters, categories, onChange }) {
  const setField = event => onChange({ ...filters, [event.target.name]: event.target.value });
  const reset = () => onChange({ q: '', completed: '', priority: '', categoryId: '' });
  return (
    <section aria-label="Фильтры">
      <h2>Фильтры</h2>
      <div className="filter-grid">
        <label>Поиск<input name="q" value={filters.q} onChange={setField} placeholder="Название задачи" /></label>
        <label>Статус<select name="completed" value={filters.completed} onChange={setField}><option value="">Все</option><option value="false">В работе</option><option value="true">Выполненные</option></select></label>
        <label>Приоритет<select name="priority" value={filters.priority} onChange={setField}><option value="">Все</option><option value="low">Низкий</option><option value="medium">Средний</option><option value="high">Высокий</option></select></label>
        <label>Категория<select name="categoryId" value={filters.categoryId} onChange={setField}><option value="">Все</option>{categories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
      </div>
      <button type="button" onClick={reset}>Сбросить фильтры</button>
    </section>
  );
}

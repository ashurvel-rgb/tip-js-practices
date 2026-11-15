import { useState } from 'react';
import { validateTaskDraft } from '../domain/task-service.js';

export default function TaskForm({ categories, initialTask = null, onSave, onCancel }) {
  const emptyDraft = { title: '', priority: 'medium', categoryId: String(categories[0]?.id ?? '') };
  const [draft, setDraft] = useState(() => initialTask ? {
    title: initialTask.title,
    priority: initialTask.priority,
    categoryId: String(initialTask.categoryId),
  } : emptyDraft);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const setField = event => setDraft(previous => ({ ...previous, [event.target.name]: event.target.value }));
  const submit = event => {
    event.preventDefault();
    const result = validateTaskDraft(draft, categories);
    setErrors(result.errors);
    setMessage('');
    if (!result.valid) return;
    if (!onSave(result.value)) {
      setMessage('Сохранить задачу не удалось.');
      return;
    }
    setMessage(initialTask ? 'Задача изменена.' : 'Задача добавлена.');
    if (!initialTask) setDraft(emptyDraft);
  };

  return (
    <section aria-label="Форма задачи">
      <h2>{initialTask ? 'Редактирование задачи' : 'Новая задача'}</h2>
      <form onSubmit={submit} noValidate>
        <label htmlFor="task-title">Название</label>
        <input id="task-title" name="title" value={draft.title} onChange={setField} aria-invalid={Boolean(errors.title)} aria-describedby={errors.title ? 'title-error' : undefined} />
        {errors.title && <p id="title-error" className="error">{errors.title}</p>}

        <label htmlFor="task-priority">Приоритет</label>
        <select id="task-priority" name="priority" value={draft.priority} onChange={setField} aria-invalid={Boolean(errors.priority)} aria-describedby={errors.priority ? 'priority-error' : undefined}>
          <option value="low">Низкий</option><option value="medium">Средний</option><option value="high">Высокий</option>
        </select>
        {errors.priority && <p id="priority-error" className="error">{errors.priority}</p>}

        <label htmlFor="task-category">Категория</label>
        <select id="task-category" name="categoryId" value={draft.categoryId} onChange={setField} aria-invalid={Boolean(errors.categoryId)} aria-describedby={errors.categoryId ? 'category-error' : undefined}>
          <option value="">Выберите категорию</option>{categories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}
        </select>
        {errors.categoryId && <p id="category-error" className="error">{errors.categoryId}</p>}
        <div className="actions"><button type="submit">{initialTask ? 'Сохранить' : 'Добавить'}</button>{initialTask && <button type="button" onClick={onCancel}>Отмена</button>}</div>
      </form>
      {message && (message.includes('не удалось') ? <p role="alert">{message}</p> : <p role="status">{message}</p>)}
    </section>
  );
}

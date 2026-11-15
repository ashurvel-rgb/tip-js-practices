export default function TaskItem({ task, categoryName, onToggle, onEdit, onDelete }) {
  const priorityNames = { low: 'Низкий', medium: 'Средний', high: 'Высокий' };
  return (
    <li className={task.completed ? 'completed' : ''}>
      <h3>{task.title}</h3>
      <p>{task.completed ? 'Выполнена' : 'В работе'} · {priorityNames[task.priority]} · {categoryName}</p>
      <div className="actions">
        <button type="button" onClick={() => onToggle(task.id)}>{task.completed ? 'Вернуть в работу' : 'Завершить'}</button>
        <button type="button" onClick={() => onEdit(task.id)}>Редактировать</button>
        <button type="button" className="danger" onClick={() => onDelete(task.id)}>Удалить</button>
      </div>
    </li>
  );
}

import React from 'react';
import { Task } from '../services/api';
import './TaskList.css';

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: 'pending' | 'in-progress' | 'done') => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onEdit, onDelete, onStatusChange }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return '#ffc107';
      case 'in-progress':
        return '#007bff';
      case 'done':
        return '#28a745';
      default:
        return '#6c757d';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (tasks.length === 0) {
    return (
      <div className="no-tasks">
        <p>No tasks found. Create your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task.id} className="task-card">
          <div className="task-header">
            <h3 className="task-title">{task.title}</h3>
            <div className="task-actions">
              <select
                value={task.status}
                onChange={(e) => onStatusChange(task.id, e.target.value as any)}
                className="status-select"
                style={{ borderColor: getStatusColor(task.status) }}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
              <button
                onClick={() => onEdit(task)}
                className="edit-button"
                title="Edit task"
              >
                ✏️
              </button>
              <button
                onClick={() => onDelete(task.id)}
                className="delete-button"
                title="Delete task"
              >
                🗑️
              </button>
            </div>
          </div>

          {task.description && (
            <p className="task-description">{task.description}</p>
          )}

          <div className="task-footer">
            <span
              className="task-status"
              style={{ backgroundColor: getStatusColor(task.status) }}
            >
              {task.status ? task.status.replace('-', ' ') : 'pending'}
            </span>
            <div className="task-dates">
              <small>Created: {formatDate(task.createdAt)}</small>
              {task.updatedAt !== task.createdAt && (
                <small>Updated: {formatDate(task.updatedAt)}</small>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
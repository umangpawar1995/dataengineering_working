import React, { useMemo } from 'react';
import Button from '../../../components/ui/Button';

const ContentTable = ({ type, items = [], onEdit, onDelete, onToggleVisibility }) => {
  const isQuestion = type === 'question';
  const columns = useMemo(() => (
    isQuestion
      ? ['Title','Tech','Difficulty','Status','Author','Created','Actions']
      : ['Title','Tech','Status','Author','Created','Actions']
  ), [isQuestion])

  const visibleStatus = (it) => isQuestion ? it.status === 'approved' : it.status === 'published';

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-muted">
          <tr>
            {columns.map(c => (
              <th key={c} className="text-left p-3 text-sm text-text-secondary">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id} className="border-b border-border">
              <td className="p-3 text-foreground">{item.title}</td>
              <td className="p-3 text-text-secondary">{item.tech_stack?.replace('_',' ')}</td>
              {isQuestion && <td className="p-3 text-text-secondary capitalize">{item.difficulty}</td>}
              <td className="p-3 text-text-secondary capitalize">{item.status}</td>
              <td className="p-3 text-text-secondary">{item?.user_profiles?.full_name || '—'}</td>
              <td className="p-3 text-text-secondary">{new Date(item.created_at).toLocaleDateString()}</td>
              <td className="p-3">
                <div className="flex gap-2">
                  <Button variant="ghost" size="xs" onClick={() => onEdit(item)}>Edit</Button>
                  <Button variant="ghost" size="xs" onClick={() => onToggleVisibility(item, !visibleStatus(item))}>{visibleStatus(item) ? 'Hide' : 'Show'}</Button>
                  <Button variant="danger" size="xs" onClick={() => onDelete(item)}>Delete</Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!items.length && (
        <div className="p-6 text-center text-text-secondary">No items found.</div>
      )}
    </div>
  )
}

export default ContentTable



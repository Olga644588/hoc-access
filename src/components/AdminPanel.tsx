import type { CurrentUser } from '../types';

interface AdminPanelProps {
  currentUser?: CurrentUser;
}

export function AdminPanel({ currentUser }: AdminPanelProps) {
  return (
    <div>
      Админская панель, пользователь: {currentUser?.name ?? currentUser?.id ?? 'неизвестный пользователь'}
    </div>
  );
}


interface AccessDeniedProps {
  message?: string;
}

export function AccessDenied({ message = 'У вас нет прав для просмотра этого раздела.' }: AccessDeniedProps) {
  return (
    <div className="access-denied">
      <h2>Доступ запрещён</h2>
      <p>{message}</p>
    </div>
  );
}

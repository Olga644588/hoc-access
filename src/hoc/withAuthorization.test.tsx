import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { withAuthorization } from './withAuthorization';

function Stub() {
  return <div>secret content</div>;
}

const Protected = withAuthorization(Stub, ['admin']);

describe('withAuthorization', () => {
  it('рендерит компонент, если роль разрешена', () => {
    render(<Protected currentUser={{ roles: ['admin'] }} />);
    expect(screen.getByText('secret content')).toBeInTheDocument();
  });

  it('показывает заглушку, если роли нет в списке', () => {
    render(<Protected currentUser={{ roles: ['user'] }} />);
    expect(screen.getByText('У вас нет прав для просмотра этого раздела.')).toBeInTheDocument();
  });

  it('показывает заглушку, если currentUser отсутствует', () => {
    render(<Protected currentUser={undefined} />);
    expect(screen.getByText('У вас нет прав для просмотра этого раздела.')).toBeInTheDocument();
  });
});

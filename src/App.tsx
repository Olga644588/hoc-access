import { withAuthorization } from './hoc/withAuthorization';
import { AdminPanel } from './components/AdminPanel';
import type { CurrentUser } from './types';

const AdminPanelWithAuth = withAuthorization(AdminPanel, ['admin']);

function CustomFallback() {
  return <div>Для просмотра этого раздела нужна авторизация.</div>;
}

const ModeratorPanelWithAuth = withAuthorization(
  AdminPanel,
  ['admin', 'moderator']
);

const adminUser: CurrentUser = { id: '1', name: 'Ольга', roles: ['admin', 'user'] };
const plainUser: CurrentUser = { id: '2', name: 'Гость', roles: ['user'] };
const moderatorUser: CurrentUser = { id: '3', name: 'Модератор', roles: ['moderator'] };

export default function App() {
  return (
    <>
      <h1>Раздел доступен администратору</h1>
      <AdminPanelWithAuth currentUser={adminUser} />

      <h1>Раздел недоступен обычному пользователю</h1>
      <AdminPanelWithAuth currentUser={plainUser} />

      <h1>Раздел без данных о пользователе</h1>
      <AdminPanelWithAuth currentUser={undefined} />

      <h1>Кастомная заглушка</h1>
      <AdminPanelWithAuth Fallback={CustomFallback} currentUser={plainUser} />

      <h1>Раздел для администратора и модератора</h1>
      <ModeratorPanelWithAuth currentUser={moderatorUser} />
    </>
  );
}

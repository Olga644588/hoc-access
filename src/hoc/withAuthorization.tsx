/**
 * HOC для ограничения доступа к компоненту по ролям.
 *
 * Принимает:
 * - WrappedComponent — защищаемый компонент;
 * - allowedRoles — массив ролей, которым разрешён доступ.
 *
 * Ожидает в пропсах объект currentUser с полем roles (массив строк).
 * Если хотя бы одна роль пользователя входит в allowedRoles, рендерит
 * WrappedComponent со всеми исходными пропсами. Иначе — заглушку
 * AccessDenied или переданный через проп Fallback компонент.
 */

import { memo, type FunctionComponent } from 'react';
import type { CurrentUser } from '../types';
import { AccessDenied } from '../components/AccessDenied';

export interface WithAuthorizationProps {
  currentUser?: CurrentUser | null;
  Fallback?: FunctionComponent;
}

export function withAuthorization<P>(
  WrappedComponent: FunctionComponent<P>,
  allowedRoles: string[]
): FunctionComponent<P & WithAuthorizationProps> {
  const WithAuthorization = memo(function WithAuthorization(
    props: P & WithAuthorizationProps
  ) {
    const { currentUser, Fallback } = props;
    const roles = currentUser?.roles;

    const hasAccess =
      Array.isArray(roles) && roles.some((role) => allowedRoles.includes(role));

    if (!hasAccess) {
      return Fallback ? <Fallback /> : <AccessDenied />;
    }

    return <WrappedComponent {...props} />;
  });

  WithAuthorization.displayName = `withAuthorization(${
    WrappedComponent.displayName ?? WrappedComponent.name ?? 'Component'
  })`;

  return WithAuthorization;
}


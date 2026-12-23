import { useQuery } from '@tanstack/react-query';

import { backendInfoQuery } from '../domains/shared/util-common/backend-info';

export function Home() {
  const { data: backend } = useQuery(backendInfoQuery);

  return (
    <>
      <h1>Welcome!</h1>
      {backend && <p className="small">Connected to {backend.name} Backend</p>}
    </>
  );
}

import { useQuery } from '@tanstack/react-query';

import { Tooltip } from '../../domains/shared/ui-common/tooltip';
import { backendInfoQuery } from '../../domains/shared/util-common/backend-info';
import styles from './dashboard.module.css';
import { useDashboardPrefs } from './dashboard-prefs';

export function PreventCaching() {
  const { data: backend } = useQuery(backendInfoQuery);
  const { preventCaching } = useDashboardPrefs();
  const isUnsupported = backend?.dashboardCaching === false;

  return (
    <div className={styles.preventCachingSlot}>
      <Tooltip
        content={
          isUnsupported &&
          `The ${backend.name} backend does not implement caching`
        }>
        <label className={styles.preventCaching} data-disabled={isUnsupported}>
          <input
            type="checkbox"
            checked={preventCaching}
            disabled={isUnsupported}
            onChange={(event) =>
              useDashboardPrefs.setState({
                preventCaching: event.target.checked,
              })
            }
          />
          Prevent caching
        </label>
      </Tooltip>
    </div>
  );
}

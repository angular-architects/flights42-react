import 'chart.js/auto';

import { Bar } from 'react-chartjs-2';

import { CHART_COLORS } from './chart-colors';
import type { ReportingChart as Chart } from './render-chart.tool';
import styles from './reporting-page.module.css';

interface ReportingChartProps {
  chart: Chart;
}

export function ReportingChart({ chart }: ReportingChartProps) {
  return (
    <>
      <h2>{chart.title}</h2>
      <div className={styles.chart}>
        <Bar
          aria-label={chart.title}
          options={{
            indexAxis: 'y',
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
          }}
          data={{
            labels: chart.data.map((item) => item.name),
            datasets: [
              {
                backgroundColor: CHART_COLORS,
                data: chart.data.map((item) => item.value),
              },
            ],
          }}
        />
      </div>
    </>
  );
}

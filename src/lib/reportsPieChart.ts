import type { AttendanceStatus } from '../types';
import type { ReportsPageStats } from './attendanceStats';

export interface ReportsPieSegment {
  name: AttendanceStatus;
  value: number;
  color: string;
}

/** Pie chart segments with zero buckets removed (Reports.tsx). */
export function buildReportsPieChartData(
  stats: Pick<ReportsPageStats, 'present' | 'absent' | 'late' | 'excused'>,
  statusColors: Record<AttendanceStatus, string>
): ReportsPieSegment[] {
  return (
    [
      { name: 'حاضر' as const, value: stats.present, color: statusColors['حاضر'] },
      { name: 'غائب' as const, value: stats.absent, color: statusColors['غائب'] },
      { name: 'متأخر' as const, value: stats.late, color: statusColors['متأخر'] },
      { name: 'بعذر' as const, value: stats.excused, color: statusColors['بعذر'] },
    ] as ReportsPieSegment[]
  ).filter((segment) => segment.value > 0);
}
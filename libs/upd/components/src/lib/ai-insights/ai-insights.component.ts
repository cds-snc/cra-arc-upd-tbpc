import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Output,
  input,
} from '@angular/core';
import type {
  TaskInsightLevel,
  TaskPerformanceInsightsData,
} from '@dua-upd/types-common';

@Component({
  selector: 'upd-ai-insights',
  templateUrl: './ai-insights.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class AiInsightsComponent {
  report = input<TaskPerformanceInsightsData | null>(null);
  loading = input(false);
  error = input(false);
  dateRangeLabel = input('');
  comparisonDateRangeLabel = input('');

  @Output() generate = new EventEmitter<void>();

  readonly priorityClasses: Record<TaskInsightLevel, string> = {
    high: 'bg-danger',
    medium: 'bg-warning text-dark',
    low: 'bg-secondary',
  };
}

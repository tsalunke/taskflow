import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'priorityLabel' })
export class PriorityLabelPipe implements PipeTransform {
  transform(value: 'low' | 'medium' | 'high'): string {
    return (
      { low: '🟢 Low priority', medium: '🟡 Medium priority', high: '🔴 High priority' }[value] ??
      'Unknown'
    );
  }
}

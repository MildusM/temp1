import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  ViewEncapsulation,
} from '@angular/core';

export const BUTTON_VARIANTS = [
  'primary',
  'destructive',
  'secondary',
  'tertiary',
  'link-primary',
  'link-secondary',
  'link-destructive',
  'link-inverse',
] as const;

export type ButtonVariant = (typeof BUTTON_VARIANTS)[number];

export const BUTTON_SIZES = ['xs', 'sm', 'md', 'lg'] as const;

export type ButtonSize = (typeof BUTTON_SIZES)[number];

@Component({
  selector: 'button[ui-button], a[ui-button]',
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': 'hostClass()',
  },
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant | 'custom'>('primary');
  readonly size = input<ButtonSize>('md');
  readonly square = input(false);

  protected readonly hostClass = computed(() => [
    'ui-button',
    this.size() ? 'is-' + this.size() : undefined,
    this.variant() ? 'is-' + this.variant() : undefined,
    this.square() ? 'is-square' : undefined,
  ]);
}

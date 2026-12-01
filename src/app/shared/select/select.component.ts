import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  forwardRef,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface SelectOption {
  readonly value: string;
  readonly label: string;
  /** Linha secundária opcional (ex.: nome da clínica). */
  readonly hint?: string;
}

let nextId = 0;

/**
 * Select com a paleta do site (o <option> nativo não aceita estilo).
 * Padrão ARIA "select-only combobox": botão com role=combobox + listbox.
 * Teclado: ↑/↓, Home/End, Enter/Espaço, Esc, Tab e busca por letra.
 * Integra com Reactive Forms via ControlValueAccessor.
 */
@Component({
  selector: 'app-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SelectComponent), multi: true }],
  host: {
    class: 'ui-select',
    '[class.is-open]': 'open()',
    '(document:pointerdown)': 'onDocPointer($event)',
  },
  template: `
    <button
      #trigger
      type="button"
      class="ui-select__trigger"
      role="combobox"
      [id]="inputId()"
      aria-haspopup="listbox"
      [attr.aria-expanded]="open()"
      [attr.aria-controls]="listId"
      [attr.aria-activedescendant]="open() ? optionId(active()) : null"
      [disabled]="disabled()"
      (click)="toggle()"
      (keydown)="onKey($event)"
      (blur)="onBlur()"
    >
      <span class="ui-select__value">
        <span>{{ selected().label }}</span>
        @if (selected().hint) {
          <small>{{ selected().hint }}</small>
        }
      </span>
      <svg class="ui-select__chevron" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
        <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <ul class="ui-select__list" role="listbox" [id]="listId" tabindex="-1" [attr.aria-labelledby]="inputId()" [hidden]="!open()">
      @for (opt of options(); track opt.value; let i = $index) {
        <li
          role="option"
          class="ui-select__option"
          [id]="optionId(i)"
          [attr.aria-selected]="opt.value === value()"
          [class.is-active]="i === active()"
          (pointerenter)="active.set(i)"
          (pointerdown)="$event.preventDefault()"
          (click)="choose(i)"
        >
          <span class="ui-select__text">
            <span>{{ opt.label }}</span>
            @if (opt.hint) {
              <small>{{ opt.hint }}</small>
            }
          </span>
          <svg class="ui-select__check" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
            <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </li>
      }
    </ul>
  `,
  styles: `
    :host {
      position: relative;
      display: block;
    }
    .ui-select__trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      width: 100%;
      min-height: 52px;
      padding: 0.4rem 0.9rem 0.4rem 1rem;
      border: 1px solid rgb(97 72 61 / 0.35);
      border-radius: var(--radius-s);
      background: var(--color-white);
      color: var(--color-text);
      font: inherit;
      font-size: 1rem;
      text-align: left;
      cursor: pointer;
      transition:
        border-color var(--dur-s),
        box-shadow var(--dur-s);

      &:hover {
        border-color: var(--color-gold);
      }
      &:focus-visible {
        border-color: var(--color-heading);
        outline: 2px solid var(--color-heading);
        outline-offset: 1px;
      }
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }
    :host(.is-open) .ui-select__trigger {
      border-color: var(--color-heading);
      box-shadow: 0 0 0 3px var(--color-gold-soft);
    }
    .ui-select__value,
    .ui-select__text {
      display: grid;
      min-width: 0;
      line-height: 1.25;
      span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      small {
        font-size: 0.875rem;
        color: rgb(97 72 61 / 0.78);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
    .ui-select__chevron {
      flex: none;
      color: var(--color-gold);
      transition: transform var(--dur-s) var(--ease-out);
    }
    :host(.is-open) .ui-select__chevron {
      transform: rotate(180deg);
      color: var(--color-heading);
    }
    .ui-select__list {
      position: absolute;
      z-index: 20;
      inset-inline: 0;
      top: calc(100% + 0.5rem);
      max-height: 18rem;
      overflow-y: auto;
      margin: 0;
      padding: 0.4rem;
      list-style: none;
      background: var(--color-white);
      border: 1px solid var(--color-gold-line);
      border-radius: var(--radius-s);
      box-shadow: 0 24px 48px -24px rgb(73 72 49 / 0.45);
      overscroll-behavior: contain;
      animation: ui-select-in 0.22s var(--ease-out);

      &[hidden] {
        display: none;
      }
    }
    @keyframes ui-select-in {
      from {
        opacity: 0;
        transform: translateY(-6px);
      }
    }
    .ui-select__option {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      min-height: 48px;
      padding: 0.55rem 0.85rem;
      border-radius: 8px;
      color: var(--color-text);
      cursor: pointer;
      transition:
        background var(--dur-s),
        color var(--dur-s);

      &.is-active {
        background: var(--color-bg);
        color: var(--color-heading);
      }
      &[aria-selected='true'] {
        color: var(--color-heading);
        font-weight: 500;
      }
    }
    .ui-select__check {
      flex: none;
      color: var(--color-accent);
      opacity: 0;
      transform: scale(0.7);
      transition:
        opacity var(--dur-s),
        transform var(--dur-s) var(--ease-out);
    }
    .ui-select__option[aria-selected='true'] .ui-select__check {
      opacity: 1;
      transform: none;
    }
    @media (prefers-reduced-motion: reduce) {
      .ui-select__list {
        animation: none;
      }
    }
  `,
})
export class SelectComponent implements ControlValueAccessor {
  readonly options = input.required<readonly SelectOption[]>();
  readonly inputId = input<string>(`ui-select-${nextId}`);

  protected readonly listId = `ui-select-list-${nextId++}`;
  protected readonly open = signal(false);
  protected readonly active = signal(0);
  protected readonly value = signal('');
  protected readonly disabled = signal(false);
  protected readonly selected = computed(
    () => this.options().find((o) => o.value === this.value()) ?? this.options()[0],
  );

  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly host: HTMLElement;
  private onChange: (v: string) => void = () => {};
  private onTouched: () => void = () => {};
  private typed = '';
  private typedTimer?: ReturnType<typeof setTimeout>;

  constructor(el: ElementRef<HTMLElement>) {
    this.host = el.nativeElement;
  }

  protected optionId(i: number): string {
    return `${this.listId}-opt-${i}`;
  }

  protected toggle(): void {
    this.open() ? this.close() : this.openList();
  }

  protected choose(i: number): void {
    const opt = this.options()[i];
    if (!opt) return;
    if (opt.value !== this.value()) {
      this.value.set(opt.value);
      this.onChange(opt.value);
    }
    this.close();
    this.trigger().nativeElement.focus();
  }

  protected onKey(e: KeyboardEvent): void {
    const last = this.options().length - 1;
    const move = (i: number) => {
      this.active.set(Math.max(0, Math.min(last, i)));
      this.scrollActive();
    };
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        this.open() ? move(this.active() + 1) : this.openList();
        break;
      case 'ArrowUp':
        e.preventDefault();
        this.open() ? move(this.active() - 1) : this.openList();
        break;
      case 'Home':
        if (this.open()) (e.preventDefault(), move(0));
        break;
      case 'End':
        if (this.open()) (e.preventDefault(), move(last));
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        this.open() ? this.choose(this.active()) : this.openList();
        break;
      case 'Escape':
        if (this.open()) (e.preventDefault(), this.close());
        break;
      case 'Tab':
        if (this.open()) this.choose(this.active());
        break;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) this.typeAhead(e.key);
    }
  }

  protected onBlur(): void {
    this.onTouched();
  }

  protected onDocPointer(e: Event): void {
    if (this.open() && !this.host.contains(e.target as Node)) this.close();
  }

  private openList(): void {
    const idx = this.options().findIndex((o) => o.value === this.value());
    this.active.set(Math.max(0, idx));
    this.open.set(true);
    this.scrollActive();
  }

  private close(): void {
    this.open.set(false);
  }

  private typeAhead(ch: string): void {
    clearTimeout(this.typedTimer);
    this.typed += ch.toLocaleLowerCase('pt-BR');
    this.typedTimer = setTimeout(() => (this.typed = ''), 600);
    const norm = (s: string) => s.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/\p{Diacritic}/gu, '');
    const i = this.options().findIndex((o) => norm(o.label).startsWith(norm(this.typed)));
    if (i < 0) return;
    if (this.open()) {
      this.active.set(i);
      this.scrollActive();
    } else {
      this.choose(i);
    }
  }

  private scrollActive(): void {
    queueMicrotask(() =>
      this.host.querySelector(`#${this.optionId(this.active())}`)?.scrollIntoView({ block: 'nearest' }),
    );
  }

  writeValue(v: string | null): void {
    this.value.set(v ?? '');
  }
  registerOnChange(fn: (v: string) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(d: boolean): void {
    this.disabled.set(d);
  }
}

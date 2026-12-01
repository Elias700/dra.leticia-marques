import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RevealDirective, SplitTextDirective } from '../../core/animations';
import { ContactService } from '../../core/contact/contact.service';
import { LOCATIONS } from '../../core/data/locations';
import { PrivacyService } from '../../shared/privacy/privacy.service';
import { SelectComponent, SelectOption } from '../../shared/select/select.component';

type Status = 'idle' | 'sending' | 'sent' | 'whatsapp' | 'error';

/**
 * Formulário opcional (além do WhatsApp): nome, telefone, área, local e melhor período, com consentimento LGPD.
 * Sem upload de fotos e sem histórico clínico. Envio via ContactService (TODO: endpoint).
 */
@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, RevealDirective, SplitTextDirective, SelectComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private readonly contact = inject(ContactService);
  protected readonly privacy = inject(PrivacyService);
  protected readonly areaOptions: readonly SelectOption[] = [
    { value: '', label: 'Ainda não sei', hint: 'A Drª. orienta na consulta' },
    { value: 'Facial', label: 'Facial' },
    { value: 'Corporal', label: 'Corporal' },
    { value: 'Capilar', label: 'Capilar' },
  ];
  protected readonly locationOptions: readonly SelectOption[] = [
    { value: '', label: 'Sem preferência' },
    ...LOCATIONS.map((l) => ({ value: l.id, label: l.district, hint: l.clinic })),
  ];
  protected readonly status = signal<Status>('idle');
  protected readonly whatsappUrl = signal('');
  protected readonly submitted = signal(false);

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.pattern(/^[\d\s()+-]{10,20}$/)]],
    area: [''],
    location: [''],
    period: [''],
    consent: [false, Validators.requiredTrue],
  });

  protected invalid(field: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[field];
    return c.invalid && (c.touched || this.submitted());
  }

  protected async submit(): Promise<void> {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      queueMicrotask(() => document.querySelector<HTMLElement>('.contact [aria-invalid="true"]')?.focus());
      return;
    }
    this.status.set('sending');
    const result = await this.contact.send(this.form.getRawValue());
    if (result.status === 'whatsapp') {
      this.whatsappUrl.set(result.url);
      this.status.set('whatsapp');
      window.open(result.url, '_blank', 'noopener');
    } else {
      this.status.set(result.status);
      if (result.status === 'sent') {
        this.form.reset();
        this.submitted.set(false);
      }
    }
  }
}

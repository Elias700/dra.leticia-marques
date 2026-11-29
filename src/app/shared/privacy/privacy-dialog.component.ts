import { ChangeDetectionStrategy, Component, ElementRef, effect, inject, viewChild } from '@angular/core';
import { ScrollAnimationService } from '../../core/animations';
import { DOCTOR } from '../../core/data/site-content';
import { IconComponent } from '../icon/icon.component';
import { PrivacyService } from './privacy.service';

/**
 * Política de Privacidade (LGPD) em <dialog> nativo (foco preso e Esc nativos).
 * TODO: revisão jurídica do texto-base abaixo antes do lançamento (dados de saúde e de imagem).
 */
@Component({
  selector: 'app-privacy-dialog',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog #dialog class="privacy" aria-labelledby="privacy-title" (close)="onClose()" (click)="onBackdrop($event)">
      <div class="privacy__inner">
        <button type="button" class="privacy__close" (click)="dialog.close()">
          <span class="visually-hidden">Fechar política de privacidade</span>
          <app-icon name="close" [size]="24" />
        </button>
        <h2 id="privacy-title">Política de <span class="accent-italic">privacidade</span></h2>
        <div class="privacy__body">
          <!-- TODO: revisão jurídica do texto-base. -->
          <p>
            Esta política explica como são tratados os dados pessoais de quem visita este site e entra em contato com
            o consultório da {{ doctor.name }} ({{ doctor.crm }}), conforme a Lei Geral de Proteção de Dados (Lei
            nº 13.709/2018).
          </p>
          <h3>Quais dados coletamos</h3>
          <p>
            Apenas os dados que você decide nos enviar: nome, telefone, área de interesse, local e período
            preferidos para contato. Não pedimos fotos, exames nem histórico clínico pelo site. Informações de
            saúde são tratadas somente na consulta, com sigilo médico.
          </p>
          <h3>Para que usamos</h3>
          <p>
            Para responder ao seu contato e agendar a sua consulta. Os dados não são vendidos nem compartilhados
            com terceiros para fins de publicidade.
          </p>
          <h3>WhatsApp e serviços de terceiros</h3>
          <p>
            Ao clicar em um botão de WhatsApp, você é direcionado ao aplicativo do WhatsApp, que tem a sua própria
            política de privacidade. Os mapas só são carregados se você clicar para vê-los.
          </p>
          <h3>Por quanto tempo guardamos</h3>
          <p>Pelo tempo necessário para o atendimento e para cumprir obrigações legais.</p>
          <h3>Seus direitos</h3>
          <p>
            Você pode pedir a confirmação, o acesso, a correção ou a exclusão dos seus dados, além de revogar o
            consentimento, a qualquer momento, pelos mesmos canais de contato deste site.
          </p>
          <h3>Imagens</h3>
          <p>
            Imagens de pacientes só são utilizadas com autorização expressa e por escrito, de acordo com as normas
            do Conselho Federal de Medicina.
          </p>
        </div>
      </div>
    </dialog>
  `,
  styles: `
    .privacy {
      width: min(720px, calc(100vw - 2rem));
      max-height: min(86vh, 900px);
      padding: 0;
      border: 1px solid var(--color-gold-line);
      border-radius: var(--radius-m);
      background: var(--color-white);
      color: var(--color-text);
      box-shadow: var(--shadow-soft);
    }
    .privacy::backdrop {
      background: rgb(73 72 49 / 0.55);
      backdrop-filter: blur(4px);
    }
    .privacy[open] {
      animation: privacy-in var(--dur-m) var(--ease-out) both;
    }
    @keyframes privacy-in {
      from {
        opacity: 0;
        transform: translateY(16px);
      }
    }
    .privacy__inner {
      position: relative;
      padding: clamp(1.5rem, 4vw, 3rem);
    }
    .privacy__close {
      position: absolute;
      top: 0.75rem;
      right: 0.75rem;
      display: grid;
      place-items: center;
      width: 48px;
      height: 48px;
      border: 0;
      border-radius: 50%;
      background: var(--color-bg);
      color: var(--color-heading);
    }
    h2 {
      font-size: clamp(2rem, 5vw, 3rem);
      margin: 0 3rem 1.5rem 0;
    }
    h3 {
      font-family: var(--font-sans);
      font-size: 1.0625rem;
      font-weight: 500;
      margin: 1.5rem 0 0.4rem;
    }
    .privacy__body p {
      font-size: 1rem;
    }
  `,
})
export class PrivacyDialogComponent {
  protected readonly privacy = inject(PrivacyService);
  private readonly anim = inject(ScrollAnimationService);
  protected readonly doctor = DOCTOR;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const el = this.dialog().nativeElement;
      if (this.privacy.open() && !el.open) {
        el.showModal();
        this.anim.stop();
      } else if (!this.privacy.open() && el.open) {
        el.close();
      }
    });
  }

  protected onClose(): void {
    this.anim.start();
    if (this.privacy.open()) this.privacy.hide();
  }

  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.dialog().nativeElement.close();
  }
}

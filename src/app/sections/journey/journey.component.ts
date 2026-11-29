import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PinSectionDirective, RevealDirective, SplitTextDirective } from '../../core/animations';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/**
 * A consulta, passo a passo: pin curto (desktop) com números em contorno dourado que se preenchem.
 * Sem prazos nem número de sessões. TODO: revisão da Drª.
 */
@Component({
  selector: 'app-journey',
  imports: [PinSectionDirective, SplitTextDirective, RevealDirective, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="consulta" class="journey" aria-labelledby="journey-title" appPinSection="130">
      <div class="journey__inner container">
        <h2 id="journey-title" class="journey__title" appSplitText="lines">
          A consulta, <span class="accent-italic">passo a passo</span>
        </h2>

        <div class="journey__progress" aria-hidden="true"><span></span></div>

        <ol class="journey__steps" role="list" appReveal="children">
          @for (step of steps; track step.title; let i = $index) {
            <li class="step" [style.--i]="i">
              <span class="step__num" aria-hidden="true">
                <span class="step__outline">0{{ i + 1 }}</span>
                <span class="step__fill">0{{ i + 1 }}</span>
              </span>
              <h3 class="step__title">{{ step.title }}</h3>
              <p class="step__text">{{ step.text }}</p>
            </li>
          }
        </ol>

        <div class="journey__cta">
          <app-whatsapp-button cta="consulta" label="Agendar a primeira consulta" />
        </div>
      </div>
    </section>
  `,
  styleUrl: './journey.component.scss',
})
export class JourneyComponent {
  // TODO: revisão da Drª.
  protected readonly steps = [
    {
      title: 'Consulta e escuta',
      text: 'Conversa sobre suas queixas, sua rotina, seu histórico de saúde e o que é importante para você.',
    },
    {
      title: 'Avaliação da pele e diagnóstico',
      text: 'Exame cuidadoso da pele, do couro cabeludo ou da região de interesse para entender cada caso.',
    },
    {
      title: 'Plano de tratamento individual',
      text: 'Proposta pensada para você, com explicação das opções, dos cuidados e dos possíveis riscos.',
    },
    {
      title: 'Acompanhamento',
      text: 'Retornos para avaliar a evolução e ajustar o plano sempre que necessário.',
    },
  ] as const;
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective, TextHighlightDirective } from '../../core/animations';
import { BotanicalComponent } from '../../shared/botanical/botanical.component';

/** Manifesto (fundo oliva): as palavras acendem no scroll e um ramo dourado se desenha. */
@Component({
  selector: 'app-manifesto',
  imports: [TextHighlightDirective, RevealDirective, BotanicalComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="manifesto" class="manifesto" aria-labelledby="manifesto-title" data-theme="dark">
      <div class="manifesto__grid container">
        <div class="manifesto__copy">
          <h2 id="manifesto-title" class="manifesto__title" appTextHighlight>
            Pele saudável vem primeiro. A beleza aparece como consequência de um cuidado que respeita a sua história,
            os seus traços e o seu tempo, com escuta, ciência e
            <em class="manifesto__gold">naturalidade.</em>
          </h2>
          <!-- TODO: revisão da Drª. -->
          <p class="manifesto__text" appReveal [revealDelay]="0.1">
            Cada plano começa por entender a sua pele e o que é importante para você. Sem exageros e sem padrões
            impostos: cuidado médico, com responsabilidade e atenção à sua autoestima.
          </p>
        </div>
        <app-botanical class="manifesto__branch" variant="branch" draw="scrub" />
      </div>
    </section>
  `,
  styleUrl: './manifesto.component.scss',
})
export class ManifestoComponent {}

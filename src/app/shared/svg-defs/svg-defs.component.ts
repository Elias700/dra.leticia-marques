import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Formas orgânicas (clipPath em objectBoundingBox) usadas pelas máscaras das fotos.
 * Renderizado no SSR: a forma final existe mesmo sem JS.
 * a = arco/gota (retratos recortados) · b = blob · c = seixo
 */
@Component({
  selector: 'app-svg-defs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <svg width="0" height="0" focusable="false">
      <defs>
        <clipPath id="om-a" clipPathUnits="objectBoundingBox">
          <path
            d="M0.5,0.015 C0.79,0.015 0.975,0.2 0.975,0.45 C0.975,0.64 0.94,0.8 0.965,1.002 L0.035,1.002 C0.06,0.8 0.025,0.64 0.025,0.45 C0.025,0.2 0.21,0.015 0.5,0.015 Z"
          />
        </clipPath>
        <clipPath id="om-b" clipPathUnits="objectBoundingBox">
          <path
            d="M0.52,0.02 C0.75,0.01 0.95,0.15 0.98,0.38 C1.01,0.6 0.91,0.8 0.73,0.93 C0.56,1.04 0.31,1 0.15,0.87 C0,0.74 -0.01,0.5 0.06,0.31 C0.13,0.13 0.31,0.03 0.52,0.02 Z"
          />
        </clipPath>
        <clipPath id="om-c" clipPathUnits="objectBoundingBox">
          <path
            d="M0.03,0.52 C0.03,0.22 0.27,0.03 0.58,0.03 C0.84,0.04 0.98,0.24 0.97,0.5 C0.96,0.79 0.75,0.98 0.44,0.97 C0.19,0.96 0.03,0.79 0.03,0.52 Z"
          />
        </clipPath>
      </defs>
    </svg>
  `,
  styles: `
    :host {
      position: absolute;
      width: 0;
      height: 0;
      overflow: hidden;
    }
  `,
})
export class SvgDefsComponent {}

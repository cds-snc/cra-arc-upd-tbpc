import { Component, inject, computed } from '@angular/core';
import { I18nFacade } from '@dua-upd/upd/state';
import { EN_CA } from '@dua-upd/upd/i18n';

@Component({
    selector: 'dua-upd-about-us',
    templateUrl: './about-us.component.html',
    styleUrls: ['./about-us.component.scss'],
    standalone: false
})
export class AboutUsComponent {
    private i18n = inject(I18nFacade);
    currentLang = this.i18n.currentLang;
    langLink = computed(() => (this.currentLang() === EN_CA ? 'en' : 'fr'));
}

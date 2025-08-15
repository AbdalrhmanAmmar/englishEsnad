import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgScrollbar } from 'ngx-scrollbar';

import {
  ContainerComponent,
  INavData,
  ShadowOnScrollDirective,
  SidebarBrandComponent,
  SidebarComponent,
  SidebarHeaderComponent,
  SidebarNavComponent,
} from '@coreui/angular-pro';

import { UserStore } from '../../../core/current-user/user-store';
import { SpinnerService } from '../../../core/services/helper-services/spinner.service';
import { DefaultFooterComponent, DefaultHeaderComponent, DefaultAsideComponent } from './';
import { navItems } from './_nav';
import { Roles } from '../../../core/interfaces/iauth';
import { TranslateModule, TranslateService } from '@ngx-translate/core';


@Component({
  selector: 'app-dashboard',
  templateUrl: './default-layout.component.html',
  styleUrls: ['./default-layout.component.scss'],
  imports: [
    SidebarComponent,
    SidebarHeaderComponent,
    SidebarBrandComponent,
    SidebarNavComponent,
    ContainerComponent,
    DefaultAsideComponent,
    DefaultFooterComponent,
    DefaultHeaderComponent,
    NgScrollbar,
    RouterOutlet,
    RouterLink,
    ShadowOnScrollDirective,
    TranslateModule
  ],
})
export class DefaultLayoutComponent implements OnInit {
  //!========> SpinnerService
  public readonly _SpinnerService = inject(SpinnerService);
    private readonly translate = inject(TranslateService); // ✅


  allNavs = [...navItems];
  navItems: INavData[] = [];

   ngOnInit(): void {
       const savedLang = localStorage.getItem('lang') || 'ar';
    this.translate.setDefaultLang(savedLang);
    this.translate.use(savedLang);

    // اختياري: اضبط اتجاه الصفحة والـ lang على <html>
    const html = document.documentElement;
    html.setAttribute('lang', savedLang);
    html.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');

    const user = UserStore.getUser();
    const filteredNavs: INavData[] = [];

    this.allNavs.forEach(item => {
      const requiredRoles = item.attributes?.['Roles'] as string[] | undefined;
      if (!requiredRoles || requiredRoles.includes(user?.Role!) || user?.Role === Roles.Developer) {
        if (item.children) {
          item.children = item.children.filter(child => {
            const childRoles = child.attributes?.['Roles'] as string[] | undefined;
            return !childRoles || childRoles.includes(user?.Role!) || user?.Role === Roles.Developer;
          });

          if (item.children.length === 0 && item.url === undefined) {
            return; 
          }
        }

        filteredNavs.push(item);
      }
    });

    this.navItems = filteredNavs;
  }
  changeLanguage(lang: 'ar' | 'en') {
    localStorage.setItem('lang', lang);
    this.translate.use(lang);

    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  }
}


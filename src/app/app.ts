import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { Toolbar } from './toolbar/toolbar';
import { Sidebar } from './sidebar/sidebar';
import { Footer } from './footer/footer';
import { CATEGORIES } from '../categories';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  imports: [Toolbar, Sidebar, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private router = inject(Router);

  private url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
  );

  currentIcon = computed(() => CATEGORIES.find((c) => '/' + c.id === this.url())?.icon ?? '');
}

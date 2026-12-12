import { Component, signal, inject, input, computed, linkedSignal, Signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { Converter } from '../converter';
import { CATEGORIES, Category } from '../../categories';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { DecimalPipe } from '@angular/common';

@Component({
  imports: [
    MatCardModule,
    MatInputModule,
    MatIconModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    DecimalPipe,
  ],
  selector: 'app-content',
  styleUrl: './content.css',
  templateUrl: './content.html',
})
export class Content {
  selectedCategory = input.required<string>();
  value = signal(0);
  converter = inject(Converter);

  protected readonly currentCategory = computed(() => {
    return CATEGORIES.find((category) => category.id === this.selectedCategory());
  });

  unit1 = linkedSignal(() => this.currentCategory()?.units[0]?.id ?? '');
  unit2 = linkedSignal(() => this.currentCategory()?.units[1]?.id ?? '');

  protected readonly result = computed(() => {
    const units = this.currentCategory()?.units;
    const from = units?.find((u) => u.id === this.unit1());
    const to = units?.find((u) => u.id === this.unit2());
    const value = this.value();
    if (!from || !to || value === null) return null;
    return this.converter.convert(value, from!, to!);
  });
  swap() {
    const from = this.unit1();
    this.unit1.set(this.unit2());
    this.unit2.set(from);
  }
}

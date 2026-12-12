import { Service } from '@angular/core';
import { Unit } from '../categories';

@Service()
export class Converter {
  convert(value: number, from: Unit, to: Unit): number {
    const base = value * from.factor + (from.offset ?? 0);
    return (base - (to.offset ?? 0)) / to.factor;
  }
}

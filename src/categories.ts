export interface Category {
  id: string;
  label: string;
  icon: string;
  units: Unit[];
}

export interface Unit {
  id: string;
  name: string;
  label: string;
  factor: number;
  offset?: number;
}

export const CATEGORIES: Category[] = [
  {
    id: 'length',
    label: 'Length',
    icon: 'straighten',
    units: [
      { id: 'm', name: 'Meter', label: 'm', factor: 1 },
      { id: 'km', name: 'Kilometer', label: 'km', factor: 1000 },
      { id: 'cm', name: 'Centimeter', label: 'cm', factor: 0.01 },
      { id: 'mm', name: 'Millimeter', label: 'mm', factor: 0.001 },
      { id: 'mi', name: 'Mile', label: 'mi', factor: 1609.344 },
      { id: 'yd', name: 'Yard', label: 'yd', factor: 0.9144 },
      { id: 'ft', name: 'Foot', label: 'ft', factor: 0.3048 },
      { id: 'in', name: 'Inch', label: 'in', factor: 0.0254 },
    ],
  },
  {
    id: 'weight',
    label: 'Weight',
    icon: 'weight',
    units: [
      { id: 'kg', name: 'Kilogram', label: 'kg', factor: 1 },
      { id: 'g', name: 'Gram', label: 'g', factor: 0.001 },
      { id: 'mg', name: 'Milligram', label: 'mg', factor: 0.000001 },
      { id: 'lb', name: 'Pound', label: 'lb', factor: 0.45359237 },
      { id: 'oz', name: 'Ounce', label: 'oz', factor: 0.028349523125 },
      { id: 'ct', name: 'Carat', label: 'ct', factor: 0.0002 },
    ],
  },
  {
    id: 'temperature',
    label: 'Temperature',
    icon: 'thermostat',
    units: [
      { id: 'c', name: 'Celsius', label: '°C', factor: 1, offset: 273.15 },
      { id: 'k', name: 'Kelvin', label: 'K', factor: 1, offset: 0 },
      { id: 'f', name: 'Fahrenheit', label: '°F', factor: 5 / 9, offset: (459.67 * 5) / 9 },
    ],
  },
  {
    id: 'velocity',
    label: 'Velocity',
    icon: 'speed',
    units: [
      { id: 'mps', name: 'Metre per second', label: 'm/s', factor: 1 },
      { id: 'kmh', name: 'Kilometre per hour', label: 'km/h', factor: 1 / 3.6 },
      { id: 'mph', name: 'Miles per hour', label: 'mph', factor: 0.44704 },
      { id: 'kn', name: 'Knot', label: 'kn', factor: 1852 / 3600 },
    ],
  },
  {
    id: 'currency',
    label: 'Currency',
    icon: 'currency_exchange',
    units: [
      { id: 'EUR', name: 'Euro', label: '€', factor: 1 },
      { id: 'USD', name: 'US Dollar', label: '$', factor: 0.8938 },
      { id: 'GBP', name: 'British Pound', label: '£', factor: 1.1982 },
      { id: 'CAD', name: 'Canadian Dollar', label: 'C$', factor: 0.639 },
      { id: 'AUD', name: 'Australian Dollar', label: 'A$', factor: 0.6236 },
      { id: 'HNL', name: 'Honduran Lempira', label: 'L', factor: 0.0333 },
      { id: 'MZN', name: 'Mozambican Metical', label: 'MT', factor: 0.01369 },
    ],
  },
];

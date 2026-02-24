export interface Car {
  id: string;
  license: string;
  availability: boolean;
  brand: string;
}

export type CarFormData = Omit<Car, 'id'>;

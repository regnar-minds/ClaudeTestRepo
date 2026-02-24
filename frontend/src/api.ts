import type { Car, CarFormData } from './types';

const BASE = '/api/car';

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status} ${res.statusText}${text ? `: ${text}` : ''}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  getAll: (): Promise<Car[]> =>
    fetch(BASE).then((r) => handleResponse<Car[]>(r)),

  getById: (id: string): Promise<Car> =>
    fetch(`${BASE}/${id}`).then((r) => handleResponse<Car>(r)),

  create: (data: CarFormData): Promise<Car> =>
    fetch(BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then((r) => handleResponse<Car>(r)),

  update: (id: string, data: CarFormData): Promise<Car> =>
    fetch(`${BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...data }),
    }).then((r) => handleResponse<Car>(r)),

  delete: (id: string): Promise<void> =>
    fetch(`${BASE}/${id}`, { method: 'DELETE' }).then((r) =>
      handleResponse<void>(r)
    ),
};

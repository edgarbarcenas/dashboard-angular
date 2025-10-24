import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function para combinar clases CSS de manera inteligente
 * Combina clsx para manejo condicional y tailwind-merge para resolver conflictos
 * 
 * @param inputs - Array de valores de clase que pueden incluir strings, objetos o arrays
 * @returns String con las clases CSS combinadas y optimizadas
 * 
 * @example
 * ```typescript
 * cn('px-2 py-1', 'bg-blue-500', { 'text-white': true })
 * // Resultado: 'px-2 py-1 bg-blue-500 text-white'
 * 
 * cn('px-2', 'px-4') // tailwind-merge resuelve el conflicto
 * // Resultado: 'px-4'
 * ```
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
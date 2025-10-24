import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IButtonComponent, ButtonVariant, ButtonSize } from '../../../application/interfaces/ui-component.interface';

/**
 * Componente de botón reutilizable siguiendo la arquitectura hexagonal
 * Implementa la interface IButtonComponent de la capa de aplicación
 * Utiliza Tailwind CSS puro sin dependencias externas
 */
@Component({
    selector: 'app-button',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './button.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent implements IButtonComponent {
    @Input() type: 'button' | 'submit' | 'reset' = 'button';
    @Input() variant: ButtonVariant = 'primary';
    @Input() size: ButtonSize = 'md';
    @Input() disabled: boolean = false;
    @Input() loading: boolean = false;
    @Input() text?: string;
    @Input() fullWidth: boolean = false;
    @Input() className?: string;
    @Input() id?: string;

    @Output() clicked = new EventEmitter<Event>();

    /**
     * Calcula las clases CSS del botón usando Tailwind CSS puro
     */
    get buttonClasses(): string {
        const baseClasses = 'inline-flex items-center justify-content-center gap-2 font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';

        // Clases según la variante
        const variantClasses = this.getVariantClasses();

        // Clases según el tamaño
        const sizeClasses = this.getSizeClasses();

        // Clase de ancho completo
        const widthClasses = this.fullWidth ? 'w-full' : '';

        // Clases adicionales del usuario
        const additionalClasses = this.className || '';

        return [baseClasses, variantClasses, sizeClasses, widthClasses, additionalClasses]
            .filter(Boolean)
            .join(' ');
    }

    /**
     * Obtiene las clases CSS según la variante del botón
     */
    private getVariantClasses(): string {
        switch (this.variant) {
            case 'primary':
                return 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-sm';
            case 'secondary':
                return 'bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-500 border border-gray-300';
            case 'destructive':
                return 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 shadow-sm';
            case 'outline':
                return 'bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500';
            case 'ghost':
                return 'bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-500';
            default:
                return 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-sm';
        }
    }

    /**
     * Obtiene las clases CSS según el tamaño del botón
     */
    private getSizeClasses(): string {
        switch (this.size) {
            case 'sm':
                return 'px-3 py-1.5 text-sm h-8';
            case 'md':
                return 'px-4 py-2 text-sm h-9';
            case 'lg':
                return 'px-6 py-2.5 text-base h-10';
            default:
                return 'px-4 py-2 text-sm h-9';
        }
    }

    /**
     * Maneja el evento click del botón
     */
    handleClick(event: Event): void {
        if (!this.disabled && !this.loading) {
            this.clicked.emit(event);
        }
    }
}
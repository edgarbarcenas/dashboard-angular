/**
 * Interface base para componentes UI siguiendo el sistema de design del proyecto
 */
export interface IUIComponent {
  /**
   * Indica si el componente está deshabilitado
   */
  disabled?: boolean;
  
  /**
   * Clases CSS adicionales para el componente
   */
  className?: string;
  
  /**
   * ID único del componente
   */
  id?: string;
}

/**
 * Variantes de tamaño disponibles en el sistema de design
 */
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * Variantes visuales del botón basadas en las variables CSS del proyecto
 */
export type ButtonVariant = 'primary' | 'secondary' | 'destructive' | 'outline' | 'ghost';

/**
 * Interface específica para componentes de botón
 */
export interface IButtonComponent extends IUIComponent {
  /**
   * Tipo de botón HTML
   */
  type?: 'button' | 'submit' | 'reset';
  
  /**
   * Variante visual del botón
   */
  variant?: ButtonVariant;
  
  /**
   * Tamaño del botón
   */
  size?: ButtonSize;
  
  /**
   * Indica si el botón está en estado de carga
   */
  loading?: boolean;
  
  /**
   * Texto del botón
   */
  text?: string;
  
  /**
   * Indica si el botón debe ocupar todo el ancho disponible
   */
  fullWidth?: boolean;
}
# Componente Button - Arquitectura Hexagonal con Tailwind CSS

## 📋 Descripción

Componente de botón reutilizable que sigue la arquitectura hexagonal y utiliza:
- **Tailwind CSS puro** sin dependencias externas
- **templateUrl** para separación de concerns
- **Nueva sintaxis de control flow** `@if` (Angular 17+)
- **Standalone components** para mejor modularidad

## 🏗️ Arquitectura

### Capa de Aplicación
- **Interface**: `IButtonComponent` define el contrato del componente
- **Tipos**: `ButtonVariant` y `ButtonSize` para tipado fuerte

### Capa de Presentación
- **Componente**: `ButtonComponent` implementa la interface
- **Template**: `button.component.html` con nueva sintaxis `@if`
- **Estilos**: Utiliza Tailwind CSS puro

## 🆕 Características Modernas

### Nueva Sintaxis de Control Flow
```html
<!-- Antes (Angular 16 y anteriores) -->
<div *ngIf="loading">Cargando...</div>

<!-- Ahora (Angular 17+) -->
@if (loading) {
  <div>Cargando...</div>
}
```

### Separación de Template
- **TypeScript**: Lógica del componente
- **HTML**: Template separado con `templateUrl`
- **Mejor mantenibilidad** y legibilidad

## 🎨 Variantes Disponibles

### Visual
- **primary**: Azul (por defecto) - Acciones principales
- **secondary**: Gris - Acciones secundarias  
- **destructive**: Rojo - Acciones peligrosas
- **outline**: Transparente con borde - Acciones alternativas
- **ghost**: Transparente - Acciones sutiles

### Tamaños
- **sm**: Pequeño (32px altura)
- **md**: Mediano (36px altura) - Por defecto
- **lg**: Grande (40px altura)

## 💻 Ejemplo de Uso

```typescript
import { Component } from '@angular/core';
import { ButtonComponent } from './presentation/components';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [ButtonComponent],
  template: `
    <div class="p-6 space-y-4">
      
      <!-- Botones básicos -->
      <div class="space-x-2">
        <app-button 
          text="Guardar" 
          variant="primary"
          (clicked)="onSave()">
        </app-button>
        
        <app-button 
          text="Cancelar" 
          variant="secondary"
          (clicked)="onCancel()">
        </app-button>
        
        <app-button 
          text="Eliminar" 
          variant="destructive"
          (clicked)="onDelete()">
        </app-button>
      </div>
      
      <!-- Botones con diferentes tamaños -->
      <div class="space-x-2">
        <app-button text="Pequeño" size="sm" variant="outline"></app-button>
        <app-button text="Mediano" size="md" variant="outline"></app-button>
        <app-button text="Grande" size="lg" variant="outline"></app-button>
      </div>
      
      <!-- Botón de carga con nueva sintaxis @if -->
      @if (isLoading) {
        <app-button 
          text="Procesando..." 
          variant="primary"
          [loading]="true"
          [disabled]="true">
        </app-button>
      } @else {
        <app-button 
          text="Procesar" 
          variant="primary"
          (clicked)="onProcess()">
        </app-button>
      }
      
      <!-- Botón de ancho completo -->
      <app-button 
        text="Ancho completo" 
        variant="primary"
        [fullWidth]="true">
      </app-button>
      
      <!-- Botón con contenido personalizado -->
      <app-button variant="ghost" (clicked)="onInfo()">
        <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
        </svg>
        Información
      </app-button>
      
      <!-- Botón condicional -->
      @if (showDeleteButton) {
        <app-button 
          text="Eliminar todo" 
          variant="destructive"
          (clicked)="onDeleteAll()">
        </app-button>
      }
      
    </div>
  `
})
})
export class ExampleComponent {
  isLoading = false;
  showDeleteButton = true;
  
  onSave() {
    this.isLoading = true;
    // Simular operación async
    setTimeout(() => {
      this.isLoading = false;
      console.log('Guardado!');
    }, 2000);
  }
  
  onCancel() {
    console.log('Cancelado');
  }
  
  onDelete() {
    if (confirm('¿Estás seguro?')) {
      console.log('Eliminado');
    }
  }
  
  onProcess() {
    this.isLoading = true;
    // Simular procesamiento
    setTimeout(() => {
      this.isLoading = false;
      console.log('Procesado!');
    }, 3000);
  }
  
  onInfo() {
    console.log('Información');
  }
  
  onDeleteAll() {
    if (confirm('¿Eliminar todos los elementos?')) {
      console.log('Todos eliminados');
      this.showDeleteButton = false;
    }
  }
}
```

## ⚙️ Propiedades del Componente

| Propiedad | Tipo | Default | Descripción |
|-----------|------|---------|-------------|
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Tipo de botón HTML |
| `variant` | `'primary' \| 'secondary' \| 'destructive' \| 'outline' \| 'ghost'` | `'primary'` | Variante visual |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tamaño del botón |
| `disabled` | `boolean` | `false` | Estado deshabilitado |
| `loading` | `boolean` | `false` | Estado de carga con spinner |
| `text` | `string` | `undefined` | Texto del botón |
| `fullWidth` | `boolean` | `false` | Ancho completo |
| `className` | `string` | `undefined` | Clases CSS adicionales |
| `id` | `string` | `undefined` | ID único del elemento |

## 🔄 Eventos

| Evento | Tipo | Descripción |
|--------|------|-------------|
| `clicked` | `EventEmitter<Event>` | Se emite al hacer clic en el botón |

## 🎯 Beneficios de la Arquitectura

### ✅ **Separación de Responsabilidades**
- Interface en capa de aplicación
- Implementación en capa de presentación
- Template separado con `templateUrl`
- Sin dependencias externas complejas

### ✅ **Tecnologías Modernas**
- Nueva sintaxis de control flow `@if` (Angular 17+)
- Standalone components para mejor modularidad
- Tailwind CSS puro sin bibliotecas adicionales
- TypeScript con tipado fuerte

### ✅ **Flexibilidad**
- Fácil personalización con `className`
- Contenido proyectado con `<ng-content>`
- Estados reactivos (loading, disabled)
- Múltiples variantes y tamaños

### ✅ **Mantenibilidad**
- Código limpio y organizado
- Template HTML separado para mejor legibilidad
- Estilos consistentes con Tailwind
- Fácil testing y debugging

### ✅ **Performance**
- Componente standalone (lazy loading)
- OnPush change detection
- CSS optimizado con Tailwind
- Control flow más eficiente con `@if`

## 🧪 Testing

```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonComponent } from './button.component';

describe('ButtonComponent', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit clicked event when not disabled', () => {
    spyOn(component.clicked, 'emit');
    
    const mockEvent = new Event('click');
    component.handleClick(mockEvent);
    
    expect(component.clicked.emit).toHaveBeenCalledWith(mockEvent);
  });

  it('should not emit when disabled', () => {
    spyOn(component.clicked, 'emit');
    component.disabled = true;
    
    const mockEvent = new Event('click');
    component.handleClick(mockEvent);
    
    expect(component.clicked.emit).not.toHaveBeenCalled();
  });

  it('should apply correct classes for primary variant', () => {
    component.variant = 'primary';
    fixture.detectChanges();
    
    expect(component.buttonClasses).toContain('bg-blue-600');
    expect(component.buttonClasses).toContain('text-white');
  });
});
```
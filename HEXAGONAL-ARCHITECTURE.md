# Arquitectura Hexagonal en Angular

Este proyecto implementa una **Arquitectura Hexagonal** (también conocida como Ports and Adapters) que promueve la separación de responsabilidades y facilita el mantenimiento, testing y escalabilidad del código.

```
src/app/
├── domain/                 # Capa de Dominio
│   ├── entities/          # Entidades de negocio
│   ├── repositories/      # Interfaces de repositorios
│   ├── services/          # Servicios de dominio
│   └── value-objects/     # Objetos de valor
├── application/           # Capa de Aplicación
│   ├── use-cases/         # Casos de uso
│   ├── dto/               # Data Transfer Objects
│   ├── interfaces/        # Interfaces de aplicación
│   └── mappers/           # Mappers entre capas
├── infrastructure/        # Capa de Infraestructura
│   ├── adapters/          # Adaptadores externos
│   ├── repositories/      # Implementaciones de repositorios
│   ├── external-services/ # Servicios externos
│   ├── http/              # Configuraciones HTTP
│   └── storage/           # Almacenamiento local
└── presentation/          # Capa de Presentación
    ├── components/        # Componentes reutilizables
    ├── pages/             # Páginas/Vistas principales
    ├── shared/            # Componentes compartidos
    ├── layouts/           # Layouts de la aplicación
    ├── guards/            # Guards de Angular
    └── interceptors/      # Interceptors HTTP
```


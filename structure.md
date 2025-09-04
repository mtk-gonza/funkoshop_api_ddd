app/
├── main.js                # entrypoint
├── config/                # variables, conexión db, middlewares globales
│   ├── database.js
│   └── env.js
├── shared/                # utilidades, errores, helpers, base repos
│   ├── errors.js
│   ├── logger.js
│   └── utils.js
├── modules/
│   ├── category/
│   │   ├── application/
│   │   │   └── category_use_cases.js
│   │   ├── controller/
│   │   │   └── category_controller.js
│   │   ├── domain/
│   │   │   ├── category_entity.js
│   │   │   └── category_repository.js
│   │   ├── infrastructure/
│   │   │   └── category_repository_impl.js
│   │   └── interface/
│   │   │   └── vehicle.controller.js
│   │   └── schemas/
│   │       └── category_schema.js
│   │
│   ├── acts/
│   │   ├── domain/
│   │   │   └── act.entity.js
│   │   ├── application/
│   │   │   └── act.useCases.js
│   │   ├── infrastructure/
│   │   │   └── act.repository.js
│   │   └── interface/
│   │       └── act.controller.js
│   └── users/   # otro feature
│       └── ...
└── tests/                  # unit/integration tests

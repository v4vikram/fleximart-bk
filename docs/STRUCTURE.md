ecommerce-api/
├── src/
│   ├── config/           # DB, environment config
│   ├── routes/           # Route definitions (products.js, users.js, etc.)
│   ├── controllers/      # Controller logic
│   ├── models/           # Database models (Mongoose/Sequelize)
│   ├── middleware/       # Auth, validation, error handlers
│   ├── services/         # Business logic (payment, mail, etc.)
│   ├── utils/            # Helpers (logger, response formatter)
│   ├── docs/             # API documentation (openapi.yaml lives here)
│   └── app.js            # Express app setup
├── tests/                # Unit/integration tests
├── .env                  # Environment variables
├── .gitignore
├── package.json
└── README.md

# Product Management Application (productapp-267)

Student ID: 1658267

A simple Product Management app built with ASP.NET Core Web API, SQL Server, Angular 18 and Angular Material.

## Project structure

```
productapp-267/
  backend/
    Product Management application backend/
      Product Management application backend/
        Controllers/ProductsController.cs
        Data/AppDbContext.cs
        Models/Product.cs
        Program.cs
        appsettings.json
  fortend/
    Product-Management-application/
      src/app/
        app.component.ts
        product.model.ts
        product.service.ts
        product-list.component.ts
        product-list.component.html
        product-form-dialog.component.ts
```

The same code is also present in the working folders `C:\Users\asp\Desktop\assingment\backend` and `C:\Users\asp\Desktop\assingment\fortend`.

## Product schema

| Field    | Type    |
| -------- | ------- |
| Id       | int     |
| Name     | string  |
| Category | string  |
| Price    | decimal |
| Quantity | int     |
| Brand    | string  |

## Prerequisites

- .NET 9 SDK
- Node.js 20 or newer
- Angular CLI 18
- SQL Server

## Database setup

The connection string is in `backend/Product Management application backend/Product Management application backend/appsettings.json`:

```
Server=.;Database=ProductDb;User Id=sa;Password=aptech;TrustServerCertificate=True;
```

Make sure SQL Server login `sa` (password `aptech`) can log in and that the `ProductDb` database exists. If it does not exist, create it once from SQL Server Management Studio or with:

```sql
CREATE DATABASE ProductDb;
GO
```

The API creates the `Products` table automatically on first run and inserts 3 sample products.

## Run the backend

```
cd backend/Product Management application backend/Product Management application backend
dotnet run
```

The API runs at http://localhost:5261

| Method | URL                 | Description        |
| ------ | ------------------- | ------------------ |
| GET    | /api/products       | Get all products   |
| GET    | /api/products/{id}  | Get one product    |
| POST   | /api/products       | Add a product      |
| PUT    | /api/products/{id}  | Update a product   |
| DELETE | /api/products/{id}  | Delete a product   |

Sample POST body:

```json
{
  "name": "Wireless Mouse",
  "category": "Electronics",
  "price": 2500,
  "quantity": 20,
  "brand": "Logitech"
}
```

## Run the frontend

Open a new terminal:

```
cd fortend/Product-Management-application
npm install
npm start
```

Open http://localhost:4200 in the browser.

## Features

- List all products in an Angular Material table
- Add a new product using an Angular Material dialog
- Edit an existing product
- Delete a product with a confirmation prompt
- `ProductService` uses `HttpClient` and returns Observables
- `ProductListComponent` loads data in `ngOnInit` using `subscribe`
- CORS is enabled on the API for http://localhost:4200

## Submission

Repository: https://github.com/maazulhaq00/ASP.NET-Web-API-and-Integration-S5.git

1. Fork the repository on GitHub.
2. Clone your fork.
3. Copy the `productapp-267` folder into the cloned repository.
4. Create a branch, commit, push and open a Pull Request to the original repository.

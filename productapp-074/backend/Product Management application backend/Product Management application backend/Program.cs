using Microsoft.EntityFrameworkCore;
using ProductApi.Data;
using ProductApi.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddCors(options =>
{
    options.AddPolicy("AngularApp", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Create the database and Products table if they do not exist yet.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();

    if (!db.Products.Any())
    {
        db.Products.AddRange(
            new Product { Name = "Wireless Mouse", Category = "Electronics", Price = 2500, Quantity = 20, Brand = "Logitech" },
            new Product { Name = "Notebook", Category = "Stationery", Price = 150, Quantity = 100, Brand = "Dollar" },
            new Product { Name = "Water Bottle", Category = "Home", Price = 800, Quantity = 35, Brand = "Milton" }
        );
        db.SaveChanges();
    }
}

app.UseCors("AngularApp");

app.MapControllers();

app.Run();

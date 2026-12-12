using todoapp.api.Models;
using todoapp.api.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddDbContext<TodoDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("TodoConnection")));

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

// Define endpoints
var todos = app.MapGroup("/api/v1/todos");
todos.MapGet("/", async (TodoDbContext db) => await db.Todos.ToListAsync());


app.MapGet("/serviceinfo", () => "aspnetcore service!");

app.Run();


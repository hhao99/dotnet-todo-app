using todoapp.api.Models;
using todoapp.api.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddDbContext<TodoDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("TodoConnection")));


// add cors policy
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

// Define endpoints

// todos api 
var todos = app.MapGroup("/api/v1/todos");

// GET /api/v1/todos
todos.MapGet("/", async (TodoDbContext db) => await db.Todos.ToListAsync());

// GET /api/v1/todos/{id}
todos.MapGet("/{id:int}", async (int id, TodoDbContext db) =>
    await db.Todos.FindAsync(id) is Todo todo ? Results.Ok(todo) : Results.NotFound());

// POST /api/v1/todos
todos.MapPost("/", async (CreateTodo createTodo, TodoDbContext db) =>
{
    var todo = new Todo
    {
        Task = createTodo.Task,
        IsCompleted = createTodo.IsCompleted ?? false
    };
    await db.Todos.AddAsync(todo);
    await db.SaveChangesAsync();
    return Results.Created($"/api/v1/todos/{todo.Id}", todo);
});

// PUT /api/v1/todos/{id}
todos.MapPut("/{id:int}", async (int id, CreateTodo updateTodo, TodoDbContext db) =>
{
    var todo = await db.Todos.FindAsync(id);
    if (todo is null)
    {
        return Results.NotFound();
    }
    todo.Task = updateTodo.Task;
    todo.IsCompleted = updateTodo.IsCompleted ?? todo.IsCompleted;
    await db.SaveChangesAsync();
    return Results.NoContent();
});

// DELETE /api/v1/todos/{id}
todos.MapDelete("/{id:int}", async (int id, TodoDbContext db) =>
{
    Console.WriteLine($"delete todo with {id}");
    var todo = await db.Todos.FindAsync(id);
    if (todo is null)
    {
        return Results.NotFound();
    }
    db.Todos.Remove(todo);
    await db.SaveChangesAsync();
    return Results.NoContent();
});




app.MapGet("/serviceinfo", () => "aspnetcore service!");

app.UseCors("AllowAll");
app.Run();


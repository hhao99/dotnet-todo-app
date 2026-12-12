using Microsoft.EntityFrameworkCore;
using todoapp.api.Models;

namespace todoapp.api.Data;
public class TodoDbContext : DbContext
{
    public TodoDbContext(DbContextOptions<TodoDbContext> options)
        : base(options)
    {
    }

    public DbSet<Todo> Todos => Set<Todo>();
}
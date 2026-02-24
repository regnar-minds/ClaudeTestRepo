using ClaudeTestProject.Models;
using Microsoft.EntityFrameworkCore;

namespace ClaudeTestProject.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Car> Cars => Set<Car>();
}

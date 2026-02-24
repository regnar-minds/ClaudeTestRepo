using ClaudeTestProject.Data;
using ClaudeTestProject.Models;
using Microsoft.EntityFrameworkCore;

namespace ClaudeTestProject.Repositories;

public class CarRepository(AppDbContext context) : ICarRepository
{
    public async Task<IEnumerable<Car>> GetAllAsync()
        => await context.Cars.ToListAsync();

    public async Task<Car?> GetByIdAsync(Guid id)
        => await context.Cars.FindAsync(id);

    public async Task<Car> CreateAsync(Car car)
    {
        car.Id = Guid.NewGuid();
        context.Cars.Add(car);
        await context.SaveChangesAsync();
        return car;
    }

    public async Task<Car?> UpdateAsync(Guid id, Car car)
    {
        var existing = await context.Cars.FindAsync(id);
        if (existing is null) return null;

        existing.License = car.License;
        existing.Availability = car.Availability;
        existing.Brand = car.Brand;
        await context.SaveChangesAsync();
        return existing;
    }

    public async Task<bool> DeleteAsync(Guid id)
    {
        var existing = await context.Cars.FindAsync(id);
        if (existing is null) return false;

        context.Cars.Remove(existing);
        await context.SaveChangesAsync();
        return true;
    }
}

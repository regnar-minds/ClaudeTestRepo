using ClaudeTestProject.Models;
using ClaudeTestProject.Repositories;

namespace ClaudeTestProject.Services;

public class CarService(ICarRepository repository) : ICarService
{
    public Task<IEnumerable<Car>> GetAllAsync()
        => repository.GetAllAsync();

    public Task<Car?> GetByIdAsync(Guid id)
        => repository.GetByIdAsync(id);

    public Task<Car> CreateAsync(Car car)
        => repository.CreateAsync(car);

    public Task<Car?> UpdateAsync(Guid id, Car car)
        => repository.UpdateAsync(id, car);

    public Task<bool> DeleteAsync(Guid id)
        => repository.DeleteAsync(id);
}

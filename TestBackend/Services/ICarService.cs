using ClaudeTestProject.Models;

namespace ClaudeTestProject.Services;

public interface ICarService
{
    Task<IEnumerable<Car>> GetAllAsync();
    Task<Car?> GetByIdAsync(Guid id);
    Task<Car> CreateAsync(Car car);
    Task<Car?> UpdateAsync(Guid id, Car car);
    Task<bool> DeleteAsync(Guid id);
}

namespace ClaudeTestProject.Models;

public class Car
{
    public Guid Id { get; set; }
    public string License { get; set; } = string.Empty;
    public bool Availability { get; set; }
    public string Brand { get; set; } = string.Empty;
}

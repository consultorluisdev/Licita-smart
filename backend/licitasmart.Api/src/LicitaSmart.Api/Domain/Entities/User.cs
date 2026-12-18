namespace LicitaSmart.Api.Domain.Entities;

public sealed class User
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Email { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string AvatarInitials { get; set; } = string.Empty;
    public ICollection<Favorito> Favoritos { get; set; }
}

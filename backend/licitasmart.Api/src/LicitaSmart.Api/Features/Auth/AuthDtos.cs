namespace LicitaSmart.Api.Features.Auth;

public sealed record LoginResponse(string Token, DateTime ExpiresAt, UserInfo User);

public sealed record UserInfo(string Id, string Nome, string Email, string AvatarInitials);

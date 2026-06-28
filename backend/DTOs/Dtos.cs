using System.ComponentModel.DataAnnotations;

namespace PratikBhagatClinic.API.DTOs;

public record AppointmentDto(
    [Required, MaxLength(100)] string FirstName,
    [Required, MaxLength(100)] string LastName,
    [Required, EmailAddress, MaxLength(200)] string Email,
    [Required, Phone, MaxLength(20)] string Phone,
    [MaxLength(500)] string? Message,
    [MaxLength(100)] string? Department,
    DateTime PreferredDate
);

public record ContactDto(
    [Required, MaxLength(150)] string Name,
    [Required, EmailAddress, MaxLength(200)] string Email,
    [Phone, MaxLength(20)] string? Phone,
    [Required, MaxLength(200)] string Subject,
    [Required, MaxLength(2000)] string Message
);

using System.ComponentModel.DataAnnotations;

namespace PratikBhagatClinic.API.Models;

public class Appointment
{
    public int Id { get; set; }

    [Required, MaxLength(100)]
    public string FirstName { get; set; } = string.Empty;

    [Required, MaxLength(100)]
    public string LastName { get; set; } = string.Empty;

    [Required, EmailAddress, MaxLength(200)]
    public string Email { get; set; } = string.Empty;

    [Required, Phone, MaxLength(20)]
    public string Phone { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? Message { get; set; }

    [MaxLength(100)]
    public string? Department { get; set; }

    public DateTime PreferredDate { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public AppointmentStatus Status { get; set; } = AppointmentStatus.Pending;
}

public enum AppointmentStatus
{
    Pending,
    Confirmed,
    Cancelled
}

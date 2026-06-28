using Microsoft.AspNetCore.Mvc;
using PratikBhagatClinic.API.Data;
using PratikBhagatClinic.API.DTOs;
using PratikBhagatClinic.API.Models;

namespace PratikBhagatClinic.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AppointmentController : ControllerBase
{
    private readonly AppDbContext _db;

    public AppointmentController(AppDbContext db) => _db = db;

    /// <summary>Book a new appointment.</summary>
    [HttpPost]
    public async Task<IActionResult> Book([FromBody] AppointmentDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        if (dto.PreferredDate < DateTime.UtcNow.Date)
            return BadRequest(new { message = "Preferred date cannot be in the past." });

        var appointment = new Appointment
        {
            FirstName    = dto.FirstName.Trim(),
            LastName     = dto.LastName.Trim(),
            Email        = dto.Email.Trim().ToLowerInvariant(),
            Phone        = dto.Phone.Trim(),
            Message      = dto.Message?.Trim(),
            Department   = dto.Department?.Trim(),
            PreferredDate = dto.PreferredDate
        };

        _db.Appointments.Add(appointment);
        await _db.SaveChangesAsync();

        return Ok(new { message = "Appointment request received. We will contact you shortly.", id = appointment.Id });
    }
}

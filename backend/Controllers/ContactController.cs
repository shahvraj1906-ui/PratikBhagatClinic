using Microsoft.AspNetCore.Mvc;
using PratikBhagatClinic.API.Data;
using PratikBhagatClinic.API.DTOs;
using PratikBhagatClinic.API.Models;

namespace PratikBhagatClinic.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContactController : ControllerBase
{
    private readonly AppDbContext _db;

    public ContactController(AppDbContext db) => _db = db;

    /// <summary>Submit a contact enquiry.</summary>
    [HttpPost]
    public async Task<IActionResult> Submit([FromBody] ContactDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var contact = new Contact
        {
            Name    = dto.Name.Trim(),
            Email   = dto.Email.Trim().ToLowerInvariant(),
            Phone   = dto.Phone?.Trim(),
            Subject = dto.Subject.Trim(),
            Message = dto.Message.Trim()
        };

        _db.Contacts.Add(contact);
        await _db.SaveChangesAsync();

        return Ok(new { message = "Thank you for reaching out. We will get back to you within 24 hours." });
    }
}

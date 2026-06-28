using System.ComponentModel.DataAnnotations;

namespace PratikBhagatClinic.API.Models;

public class BlogPost
{
    public int Id { get; set; }

    [Required, MaxLength(300)]
    public string Title { get; set; } = string.Empty;

    [Required, MaxLength(500)]
    public string Excerpt { get; set; } = string.Empty;

    [Required]
    public string Content { get; set; } = string.Empty;

    [MaxLength(100)]
    public string Category { get; set; } = "Health";

    [MaxLength(300)]
    public string? ImageUrl { get; set; }

    public DateTime PublishedAt { get; set; } = DateTime.UtcNow;

    public bool IsPublished { get; set; } = true;

    [MaxLength(300)]
    public string Slug { get; set; } = string.Empty;
}

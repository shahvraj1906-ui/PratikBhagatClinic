using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PratikBhagatClinic.API.Data;

namespace PratikBhagatClinic.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BlogController : ControllerBase
{
    private readonly AppDbContext _db;

    public BlogController(AppDbContext db) => _db = db;

    /// <summary>Get all published blog posts (latest first).</summary>
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var posts = await _db.BlogPosts
            .Where(p => p.IsPublished)
            .OrderByDescending(p => p.PublishedAt)
            .Select(p => new
            {
                p.Id, p.Title, p.Excerpt, p.Category,
                p.ImageUrl, p.PublishedAt, p.Slug
            })
            .ToListAsync();

        return Ok(posts);
    }

    /// <summary>Get a single blog post by slug.</summary>
    [HttpGet("{slug}")]
    public async Task<IActionResult> GetBySlug(string slug)
    {
        var post = await _db.BlogPosts
            .Where(p => p.IsPublished && p.Slug == slug)
            .FirstOrDefaultAsync();

        if (post is null) return NotFound();
        return Ok(post);
    }
}

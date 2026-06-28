using Microsoft.EntityFrameworkCore;
using PratikBhagatClinic.API.Models;

namespace PratikBhagatClinic.API.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Appointment> Appointments => Set<Appointment>();
    public DbSet<Contact> Contacts => Set<Contact>();
    public DbSet<BlogPost> BlogPosts => Set<BlogPost>();
}

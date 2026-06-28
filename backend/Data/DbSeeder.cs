using PratikBhagatClinic.API.Models;

namespace PratikBhagatClinic.API.Data;

public static class DbSeeder
{
    public static void Seed(AppDbContext db)
    {
        if (db.BlogPosts.Any()) return;

        db.BlogPosts.AddRange(
            new BlogPost
            {
                Title = "Understanding Laparoscopic Surgery: What You Need to Know",
                Excerpt = "Laparoscopic surgery offers a minimally invasive alternative to open surgery with faster recovery times and less post-operative pain.",
                Content = "Laparoscopic surgery, also known as keyhole surgery, is a modern surgical technique in which operations are performed away from their location through small incisions elsewhere in the body. The technique was developed to minimize the trauma of surgery, reduce recovery time, and lower the risk of complications...",
                Category = "Surgery",
                Slug = "understanding-laparoscopic-surgery",
                PublishedAt = DateTime.UtcNow.AddDays(-10),
                ImageUrl = "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=600"
            },
            new BlogPost
            {
                Title = "Gallbladder Stones: Symptoms, Causes & Treatment",
                Excerpt = "Gallstones affect millions of people worldwide. Learn about symptoms, risk factors, and when surgical intervention is necessary.",
                Content = "Gallstones are hardened deposits that form in the gallbladder, a small organ below the liver. They can range in size from a grain of sand to a golf ball. While some people with gallstones never experience symptoms, others suffer from intense abdominal pain that requires medical attention...",
                Category = "Health",
                Slug = "gallbladder-stones-symptoms-causes-treatment",
                PublishedAt = DateTime.UtcNow.AddDays(-20),
                ImageUrl = "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600"
            },
            new BlogPost
            {
                Title = "Early Signs of Gastrointestinal Cancer You Should Not Ignore",
                Excerpt = "Early detection of GI cancers significantly improves treatment outcomes. Know the warning signs that warrant immediate medical attention.",
                Content = "Gastrointestinal (GI) cancers include cancers of the esophagus, stomach, liver, pancreas, colon, and rectum. Early detection is crucial for successful treatment. Many GI cancers are treatable if caught in their early stages...",
                Category = "Cancer Awareness",
                Slug = "early-signs-of-gastrointestinal-cancer",
                PublishedAt = DateTime.UtcNow.AddDays(-30),
                ImageUrl = "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600"
            }
        );

        db.SaveChanges();
    }
}

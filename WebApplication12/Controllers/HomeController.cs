using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using WebApplication12.Models;

namespace WebApplication12.Controllers
{
    public class HomeController : Controller
    {
        private string _connectionString =
            @"Data Source=.\sqlexpress;Initial Catalog=SignupsDb;Integrated Security=True;TrustServerCertificate=true;";
        public IActionResult Index()
        {
            return View();
        }

        [HttpPost]
        public IActionResult CheckboxDemo(string name, bool isAmazing)
        {
            return View(new CheckboxDemoViewModel
            {
                Name = name,
                IsAmazing = isAmazing
            });
        }

        public IActionResult Signup()
        {
            return View();
        }

        [HttpPost]
        public IActionResult SignUp(Signup signup)
        {
            SignupDb db = new SignupDb(_connectionString);
            db.Add(signup);
            return Redirect("/home/signup");
        }
    }
}

using Microsoft.AspNetCore.Mvc;

namespace TutorHobbyMVC.Controllers;

public class HomeController: Controller
{
    // GET
    public IActionResult Index()
    {
        return View();
    }

    public IActionResult Tutor()
    {
        // Write our code here
        return View();
    }
}
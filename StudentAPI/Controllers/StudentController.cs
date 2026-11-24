using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentAPI.Data;
using StudentAPI.Models;

namespace StudentAPI.Controllers
{
    [Route("api/[controller]/[action]")]
    [ApiController]
    public class StudentController : ControllerBase
    {
        private readonly AppDbContext _db;
        public StudentController(AppDbContext db)
        {
            _db = db;
        }

        [HttpGet]
        public IActionResult GetAllStudents()
        {
            var students = _db.Students.ToList();
            return Ok(students);
        }

        [HttpPost]
        public IActionResult CreateStudent(Student student)
        {
            var newStudent = new Student
            {
                FirstName = student.FirstName,
                LastName = student.LastName,
                RollNumber = student.RollNumber,
                Gender = student.Gender            
            };

            _db.Students.Add(newStudent);
            _db.SaveChanges();

            return Ok(newStudent);
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteStudent(int id)
        {
            var student = _db.Students.Find(id);

            if (student == null)
                return NotFound();

            _db.Students.Remove(student);
            _db.SaveChanges();

            return Ok("Student deleted successfully");
        }
    }
}

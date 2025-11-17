using System.ComponentModel.DataAnnotations.Schema;

namespace AngularAPi.Models
{
    public class Student
    {
        [DatabaseGenerated(DatabaseGeneratedOption.None)]
        public int Id { get; set; }
        public string Name { get; set; }
        public int Age { get; set; }
    }
}

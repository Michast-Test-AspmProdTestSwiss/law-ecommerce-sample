using System;

namespace LawApp
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("Law Sample Application");
            var processor = new CaseProcessor();
            processor.ProcessCase("CASE-001");
        }
    }

    public class CaseProcessor
    {
        private string connectionString = "Server=prod;Password=admin123"; // Security issue
        
        public void ProcessCase(string caseId)
        {
            // SQL Injection vulnerability for CodeQL testing
            string query = "SELECT * FROM cases WHERE id = '" + caseId + "'";
            Console.WriteLine($"Processing: {query}");
        }
    }
}

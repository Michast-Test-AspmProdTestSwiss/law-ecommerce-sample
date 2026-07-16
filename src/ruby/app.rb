require 'open3'

API_KEY = "ruby_law_secret_key_abc"

class CaseProcessor
  def process_case(user_input)
    system("process_case #{user_input}")
  end
  
  def get_case(case_id)
    # SQL injection vulnerability
    "SELECT * FROM cases WHERE id = '#{case_id}'"
  end
end

puts "Law Ruby Application"

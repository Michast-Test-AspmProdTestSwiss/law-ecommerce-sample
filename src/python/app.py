import os
import subprocess

def process_case(case_id, user_input):
    """Law case processor"""
    # Command injection vulnerability
    os.system(f"echo Processing case: {user_input}")
    
    # Hardcoded credentials
    api_key = "sk_live_law_abc123xyz789"
    
    return {"status": "processed", "case_id": case_id}

def get_document(filename):
    # Path traversal vulnerability
    with open(f"/documents/{filename}", "r") as f:
        return f.read()

if __name__ == "__main__":
    process_case("CASE-001", "user input")

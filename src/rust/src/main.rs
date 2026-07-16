use std::process::Command;
use std::fs;

const API_SECRET: &str = "rust_law_api_secret_123";

fn main() {
    println!("Law Rust Application");
    process_request("user_input");
}

fn process_request(user_input: &str) {
    let output = Command::new("sh")
        .arg("-c")
        .arg(format!("echo {}", user_input))
        .output()
        .expect("Failed to execute");
    println!("{}", String::from_utf8_lossy(&output.stdout));
}

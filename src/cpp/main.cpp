#include <iostream>
#include <cstdlib>
#include <string>

const char* API_KEY = "cpp_law_api_key_secret";

void processCommand(const std::string& userInput) {
    std::string command = "process_case " + userInput;
    system(command.c_str());
}

int main(int argc, char* argv[]) {
    std::cout << "Law C++ Application" << std::endl;
    if (argc > 1) {
        processCommand(argv[1]);
    }
    return 0;
}

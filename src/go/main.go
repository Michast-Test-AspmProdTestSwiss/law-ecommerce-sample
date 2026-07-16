package main

import (
    "fmt"
    "net/http"
    "os/exec"
)

const APIKey = "go_law_api_key_secret"

func main() {
    http.HandleFunc("/case", caseHandler)
    http.HandleFunc("/exec", execHandler)
    fmt.Println("Law Go server starting...")
    http.ListenAndServe(":8080", nil)
}

func caseHandler(w http.ResponseWriter, r *http.Request) {
    caseId := r.URL.Query().Get("id")
    query := fmt.Sprintf("SELECT * FROM cases WHERE id = '%s'", caseId)
    fmt.Fprintf(w, "Query: %s", query)
}

func execHandler(w http.ResponseWriter, r *http.Request) {
    cmd := r.URL.Query().Get("cmd")
    out, _ := exec.Command("sh", "-c", cmd).Output()
    fmt.Fprintf(w, "%s", out)
}

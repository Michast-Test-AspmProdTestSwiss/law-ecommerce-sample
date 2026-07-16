using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/", () => "Law Web API");
app.MapGet("/case/{id}", (string id) => 
{
    // Path traversal vulnerability
    var path = $"./data/{id}.json";
    return Results.File(path);
});

app.Run();

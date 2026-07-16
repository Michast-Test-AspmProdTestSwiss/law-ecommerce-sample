package com.law;

import java.sql.*;
import java.io.*;

public class Main {
    private static final String DB_PASSWORD = "law_db_pass_123";
    
    public static void main(String[] args) {
        System.out.println("Law Java Application");
        processQuery(args.length > 0 ? args[0] : "default");
    }
    
    public static void processQuery(String userInput) {
        String query = "SELECT * FROM cases WHERE id = '" + userInput + "'";
        System.out.println("Executing: " + query);
    }
}

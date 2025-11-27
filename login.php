<?php
session_start();

// Überprüfe, ob das Formular abgeschickt wurde und es eine POST-Anfrage ist
if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST["submit"])) {

    // Benutzereingaben aus dem Formular
    $username_input = trim($_POST["username"]);
    $password_input = trim($_POST["password"]);

    // Lese die Datei login-data.txt zeilenweise ein
    $file_lines = file("login-data.txt", FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);

    // Überprüfe jede Zeile, um Benutzername und Passwort zu finden
    $login_successful = false;

    foreach ($file_lines as $line) {
        // Dateiinhalt aufteilen: Benutzername und Passwort trennen
        $exp = explode(":", $line);

        // Überprüfen, ob die Zeile korrekt aufgeteilt wurde (mindestens 3 Teile)
        if (count($exp) >= 3) {
            $username_file = trim($exp[0]);  // Benutzername an der ersten Stelle
            $password_file = trim($exp[2]);  // Passwort an der dritten Stelle

            // Überprüfe, ob der eingegebene Benutzername und das Passwort übereinstimmen
            if ($username_input === $username_file && $password_input === $password_file) {
                $login_successful = true;
                $_SESSION["username"] = $username_input; // Speichere den Benutzer in der Session
                break; // Login erfolgreich, breche die Schleife ab
            }
        }
    }

    // Prüfe, ob der Login erfolgreich war
    if ($login_successful) {
        echo "Login erfolgreich!";
        header('Location: index.html');

    } else {
        echo "Benutzername oder Passwort ist falsch!";
    }
}
?>

<html lang="de">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body id="login_body">
    <div class="modal-overlay">
        <div class="login-container">
            <a href="index.html" class="close-button">&times;</a>
            <img src="bilder/hochschule_logo.png" alt="Hochschule Logo" class="logo">
            <div class="form-group">
                    <label for="password">Noch keinen Account?</label>
                    <a href="register.php">
                        <button>Klicken sie hier!</button>
                    </a> 
            </div>
            <form action="login.php" method="POST">
                <h1>Login</h1>

                <div class="form-group">
                    <label for="username">Benutzername:</label>
                    <input type="text" placeholder="Benutzername" name="username" autocomplete="off" required>
                </div>
                <div class="form-group">
                    <label for="password">Passwort:</label>
                    <input type="password" placeholder="Passwort" name="password" autocomplete="off" required>
                </div>
                <button name="submit">Login</button>
                
        </form>
        </div>
    </div>
</body>
</html>

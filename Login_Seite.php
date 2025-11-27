

<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Formular</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body id="login_body">
    <div class="modal-overlay">
        <div class="login-container">
            <a href="index.html" class="close-button">&times;</a>
            <img src="bilder/hochschule_logo.png" alt="Hochschule Logo" class="logo">
            <h2>Login</h2>
            <form action="Login_Seite.php" method="POST">
                <div class="form-group">
                    <label for="username">Benutzername:</label>
                    <input type="text" id="username" name="username" required>
                </div>
                <div class="form-group">
                    <label for="password">Passwort:</label>
                    <input type="password" id="password" name="password" required>
                </div>
                <button type="submit" class="login-button">Anmelden</button>
            </form>
            <a href="#" class="forgot-password">Passwort vergessen?</a>
        </div>
    </div>
</body>
</html>

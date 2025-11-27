<?php
  
  extract($_REQUEST);
  if(isset($_POST["submit"])){

    $username = $_POST["username"];
    $email = $_POST["email"];
    $password = $_POST["password"];
    $file=fopen("login-data.txt", "a");
   fwrite($file, $username .":");
   fwrite($file, $email .":");
   fwrite($file, $password ."\n");
   fclose($file);
   header("location: login.php");
  }
  
 ?>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registrieren</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body id="login_body">
    <div class="modal-overlay">
        <div class="login-container">
            <a href="index.html" class="close-button">&times;</a>
            <img src="bilder/hochschule_logo.png" alt="Hochschule Logo" class="logo">
            <div class="form-group">
                    <label for="password">Bereits einen Account?</label>
                    <a href="login.php">
                        <button>Klicken sie hier!</button>
                    </a> 
            </div>
            <form action="register.php" method="POST">
                <h1>Account Erstellen</h1>
                
                
                <div class="form-group">
                    <label for="username">Benutzername:</label>
                    <input type="text" placeholder="Benutzername" name="username" autocomplete="off" required>
                </div>

                <div class="form-group">
                    <label for="password">Email:</label>
                    <input type="text" placeholder="Email" name="email" autocomplete="off" required>
                </div>

                <div class="form-group">
                    <label for="password">Passwort:</label>
                    <input type="password" placeholder="Passwort" name="password" autocomplete="off" required>
                </div>
                
                <button name="submit">Erstellen</button>
                
        </form>
        </div>
    </div>
</body>
</html>
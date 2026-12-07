<?php
$url = "http://localhost:8082/TranslatorProject-1.0-SNAPSHOT/api/translate";
$username = "translator";
$password = readline("Mot de passe : ");

$text = readline("Texte en anglais : ");

$ch = curl_init($url);

curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, $text);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: text/plain"
]);
curl_setopt($ch, CURLOPT_USERPWD, $username . ":" . $password);

$response = curl_exec($ch);
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);

if ($status == 200) {
    echo "Traduction : " . $response . PHP_EOL;
} elseif ($status == 401) {
    echo "Erreur : authentification échouée." . PHP_EOL;
} else {
    echo "Erreur : " . $status . " " . $response . PHP_EOL;
}

curl_close($ch);
?>

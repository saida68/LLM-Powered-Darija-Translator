import requests
from requests.auth import HTTPBasicAuth

url = "http://localhost:8082/TranslatorProject-1.0-SNAPSHOT/api/translate"

username = "translator"
password = input("Mot de passe : ")

text = input("Texte en anglais : ")

response = requests.post(
    url,
    data=text,
    headers={"Content-Type": "text/plain"},
    auth=HTTPBasicAuth(username, password)
)

if response.status_code == 200:
    print("Traduction :", response.text)
elif response.status_code == 401:
    print("Erreur : authentification échouée.")
else:
    print("Erreur :", response.status_code, response.text)
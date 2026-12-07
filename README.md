# LLM-Powered Darija Translator

An LLM-powered RESTful Web Service built with the **Jakarta RESTful Web Services API** for translating English text into natural Moroccan Darija using Google Gemini. The service is secured with Basic Authentication and integrated with multiple clients: Chrome Extension, Python, PHP, and React Native mobile application.

## 1. Project Overview

This project aims to develop an intelligent translation system that uses a Large Language Model (LLM) to translate English text into Moroccan Darija, written in Arabic script.

The system provides a centralized RESTful API that can be accessed by different client applications.

## 2. Project Objectives

- Develop an LLM-powered RESTful Web Service using Jakarta REST.
- Integrate Google Gemini API for natural Moroccan Darija translation.
- Secure the REST API using Basic Authentication.
- Provide multiple client applications to consume the translation service.
- Demonstrate interoperability between different technologies and platforms.

## 3. System Architecture

The system follows a client-server architecture.

**Backend:**
- Exposes a RESTful API using Jakarta REST.
- Receives translation requests through HTTP POST.
- Validates the submitted text.
- Communicates with Google Gemini API.
- Returns the generated translation to the client.

**LLM Integration:**

The backend communicates with Google's Gemini API using Java's built-in HTTP Client. It sends a translation prompt and processes the JSON response returned by the model.

**Clients:**
- Chrome Extension
- Python Client
- PHP Client
- React Native Mobile Application

All clients communicate with the same RESTful backend.

## 4. Technologies Used

| Component | Technologies |
|---|---|
| Backend | Java 17, Jakarta REST 4.0 |
| JSON Processing | Gson 2.13.2 |
| HTTP Communication | Java HTTP Client |
| Build Tool | Apache Maven |
| Application Server | WildFly |
| LLM Provider | Google Gemini API |
| Authentication | Jakarta Authentication, Basic Authentication |
| Chrome Extension | JavaScript, HTML, CSS, Chrome Extension Manifest V3 |
| Python Client | Python |
| PHP Client | PHP |
| Mobile Application | React Native, Expo |
| Testing | Postman|

## 5. Project Structure

```text
TranslatorProject/
│
├── src/
│   └── main/
│       └── java/
│           └── ma/wisd/translatorproject/
│               ├── TranslatorApplication.java
│               ├── TranslatorResource.java
│               └── TranslatorService.java
│
├── TranslatorChromeExtension/
├── TranslatorMobileClient/
├── TranslatorPHPClient/
├── TranslatorPythonClient/
│
├── .mvn/
├── .gitignore
├── mvnw
├── mvnw.cmd
├── pom.xml
└── README.md
```

## 6. Backend Implementation

The backend is implemented as a Maven-based Java web application packaged as a WAR file.

### REST API Endpoint

| Property | Value |
|---|---|
| HTTP Method | POST |
| Endpoint | `/api/translate` |
| Content-Type | `text/plain` |
| Response Type | `text/plain` |
| Authentication | Basic Authentication |

### Translation Process

1. The client sends an HTTP POST request containing the text to translate.
2. The REST resource receives the request.
3. The input is checked to ensure it is not empty.
4. The `TranslatorService` prepares a prompt requesting a natural Moroccan Darija translation in Arabic script.
5. The backend sends the prompt to Google Gemini API.
6. The response is processed using Gson.
7. The translated text is returned to the client.

### Main Backend Classes
**TranslatorApplication.java**

Defines the Jakarta REST application configuration and the base path for the REST API.

**TranslatorResource.java**

Defines the REST endpoint and handles incoming translation requests.

**TranslatorService.java**

Handles the communication with Google Gemini API, constructs the translation prompt, processes the JSON response, and retrieves the generated translation.

## 7. Security

The RESTful Web Service is protected using Basic Authentication through Jakarta Authentication.

Clients must provide valid authentication credentials when accessing the protected translation endpoint.

The Gemini API key is retrieved through an environment variable:

```text
GEMINI_API_KEY
```

This prevents the API key from being hardcoded in the Java source code.

## 8. Installation and Configuration

### Prerequisites

- JDK 17 or later
- Apache Maven
- WildFly Application Server
- Google Gemini API key
- Node.js and npm for the relevant JavaScript clients
- Python for the Python client
- PHP for the PHP client
- Expo environment for the React Native application

### Configure the Gemini API Key

Set the `GEMINI_API_KEY` environment variable with your own Google Gemini API key before starting the backend.

### Build the Backend

From the root project directory, execute:

```bash
mvn clean package
```

The generated WAR file will be located in:

```text
target/
```

Deploy the WAR file to WildFly.

## 9. Running the Applications

Start the WildFly server and deploy the backend application.

Then launch the desired client application:

- **Chrome Extension:** Load the extension into Google Chrome.
- **Python Client:** Run the Python application using its dependencies.
- **PHP Client:** Run the PHP application in its configured environment.
- **React Native Client:** Start the Expo application and connect the mobile device to the backend.

All clients must be configured to communicate with the backend's accessible URL.

## 10. Testing

The RESTful Web Service can be tested using Postman or another HTTP client.

A successful request must include:
- HTTP method: POST
- Valid Basic Authentication credentials
- Content-Type: `text/plain`
- Text to translate in the request body

The expected response is the translated text in Moroccan Darija using Arabic script.

## 11. Future Improvements

Possible extensions include:
- Speech-to-text translation.
- Text-to-speech playback.
- Additional source languages.
- Integration of lightweight local language models.



## UML Diagrams

### 1. Class Diagram

![Class Diagram](diagrams/Class%20Diagram.png)

### 2. Deployment Diagram

![Deployment Diagram](diagrams/Deployment%20Diagram.png)


## 12. Author

Developed as part of **Mini Project 2: LLM-powered RESTful Web Service**, under the supervision of **Pr. El Habib Nfaoui**.

**Master's Program:** Web Intelligence and Data Science (WISD)  
**Institution:** Faculty of Sciences Dhar El Mahraz, Sidi Mohamed Ben Abdellah University, Fez, Morocco.

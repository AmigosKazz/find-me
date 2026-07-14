package mg.findme.findmebackend.exception;

public class InvalidGoogleTokenException extends RuntimeException {
    public InvalidGoogleTokenException() {
        super("Google ID token is invalid");
    }
}

package mg.findme.findmebackend.utils;

import java.security.SecureRandom;

public final class VerificationCodeGenerator {

    private static final SecureRandom RNG = new SecureRandom();

    private VerificationCodeGenerator() { }

    public static String sixDigitCode() {
        return String.format("%06d", RNG.nextInt(1_000_000));
    }
}

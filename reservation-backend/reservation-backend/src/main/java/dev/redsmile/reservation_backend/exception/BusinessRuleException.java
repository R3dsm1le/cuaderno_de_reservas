package dev.redsmile.reservation_backend.exception;

/**
 * Thrown when a business rule is violated (e.g. duplicate reservation, invalid state).
 */
public class BusinessRuleException extends RuntimeException {

    public BusinessRuleException(String message) {
        super(message);
    }

    public BusinessRuleException(String message, Throwable cause) {
        super(message, cause);
    }
}

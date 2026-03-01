package dev.redsmile.reservation_backend.exception;

/**
 * DTO for error responses in the API.
 *
 * @param message the error message
 */
public record ErrorResponse(String message) {}

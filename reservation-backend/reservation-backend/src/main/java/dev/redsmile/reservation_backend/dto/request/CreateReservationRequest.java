package dev.redsmile.reservation_backend.dto.request;

import java.time.LocalDate;
import java.time.LocalTime;

/**
 * Request DTO for creating a new reservation.
 *
 * @param clientName the client name
 * @param date       the reservation date
 * @param time       the reservation time
 * @param service    the service name
 */
public record CreateReservationRequest(
        String clientName,
        LocalDate date,
        LocalTime time,
        String service
) {}

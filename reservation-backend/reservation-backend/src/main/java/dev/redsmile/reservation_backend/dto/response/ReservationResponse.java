package dev.redsmile.reservation_backend.dto.response;

import dev.redsmile.reservation_backend.entity.ReservationStatus;

import java.time.LocalDate;
import java.time.LocalTime;

/**
 * Response DTO for a reservation.
 *
 * @param id         the reservation id
 * @param clientName the client name
 * @param date       the reservation date
 * @param time       the reservation time
 * @param service    the service name
 * @param status     the reservation status
 */
public record ReservationResponse(
        Long id,
        String clientName,
        LocalDate date,
        LocalTime time,
        String service,
        ReservationStatus status
) {}

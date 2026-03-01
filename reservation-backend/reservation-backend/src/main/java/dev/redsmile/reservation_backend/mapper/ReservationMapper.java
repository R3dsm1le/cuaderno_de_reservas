package dev.redsmile.reservation_backend.mapper;

import dev.redsmile.reservation_backend.dto.request.CreateReservationRequest;
import dev.redsmile.reservation_backend.dto.response.ReservationResponse;
import dev.redsmile.reservation_backend.entity.Reservation;
import dev.redsmile.reservation_backend.entity.ReservationStatus;

/**
 * Mapper for converting between reservation DTOs and entities.
 */
public final class ReservationMapper {

    private ReservationMapper() {
    }

    /**
     * Converts a creation request DTO into a new {@link Reservation} entity.
     *
     * @param request the creation request (must not be null)
     * @return a new reservation entity with ACTIVE status
     */
    public static Reservation toEntity(CreateReservationRequest request) {
        Reservation reservation = new Reservation();
        reservation.setClientName(request.clientName());
        reservation.setDate(request.date());
        reservation.setTime(request.time());
        reservation.setService(request.service());
        reservation.setStatus(ReservationStatus.ACTIVE);
        return reservation;
    }

    /**
     * Converts a {@link Reservation} entity into a response DTO.
     *
     * @param reservation the reservation entity (must not be null)
     * @return the reservation response DTO
     */
    public static ReservationResponse toResponse(Reservation reservation) {
        return new ReservationResponse(
                reservation.getId(),
                reservation.getClientName(),
                reservation.getDate(),
                reservation.getTime(),
                reservation.getService(),
                reservation.getStatus()
        );
    }
}


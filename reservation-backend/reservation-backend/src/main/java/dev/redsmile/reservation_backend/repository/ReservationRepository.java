package dev.redsmile.reservation_backend.repository;

import dev.redsmile.reservation_backend.entity.Reservation;
import dev.redsmile.reservation_backend.entity.ReservationStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.time.LocalTime;

/**
 * Spring Data repository for managing {@link Reservation} persistence.
 */
public interface ReservationRepository extends JpaRepository<Reservation, Long> {

    /**
     * Checks whether a reservation already exists for the given date and time.
     *
     * @param date the reservation date (must not be null)
     * @param time the reservation time (must not be null)
     * @return {@code true} if a matching reservation exists; otherwise {@code false}
     */
    boolean existsByDateAndTime(LocalDate date, LocalTime time);

    /**
     * Checks whether an active reservation exists for the given date and time.
     *
     * @param date   the reservation date (must not be null)
     * @param time   the reservation time (must not be null)
     * @param status the reservation status to match (e.g. ACTIVE)
     * @return {@code true} if a matching reservation exists; otherwise {@code false}
     */
    boolean existsByDateAndTimeAndStatus(LocalDate date, LocalTime time, ReservationStatus status);
}


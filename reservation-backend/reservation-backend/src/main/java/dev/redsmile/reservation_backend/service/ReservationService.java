package dev.redsmile.reservation_backend.service;

import dev.redsmile.reservation_backend.dto.request.CreateReservationRequest;
import dev.redsmile.reservation_backend.dto.response.ReservationResponse;
import dev.redsmile.reservation_backend.entity.Reservation;
import dev.redsmile.reservation_backend.entity.ReservationStatus;
import dev.redsmile.reservation_backend.exception.BusinessRuleException;
import dev.redsmile.reservation_backend.exception.ResourceNotFoundException;
import dev.redsmile.reservation_backend.mapper.ReservationMapper;
import dev.redsmile.reservation_backend.repository.ReservationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service containing the business logic for reservations.
 */
@Service
public class ReservationService {

    private static final String DUPLICATE_SLOT_MESSAGE = "A reservation already exists for date %s and time %s";
    private static final String RESERVATION_NOT_FOUND_MESSAGE = "No reservation found with id %d";
    private static final String ALREADY_CANCELLED_MESSAGE = "Reservation with id %d is already cancelled";

    private final ReservationRepository reservationRepository;

    public ReservationService(ReservationRepository reservationRepository) {
        this.reservationRepository = reservationRepository;
    }

    /**
     * Returns all reservations.
     *
     * @return list of all reservations as response DTOs
     */
    public List<ReservationResponse> findAll() {
        return reservationRepository.findAll().stream()
                .map(ReservationMapper::toResponse)
                .toList();
    }

    /**
     * Creates a reservation only if no other active reservation exists for the same date and time.
     *
     * @param request the creation data (must not be null)
     * @return the created reservation as a response DTO
     * @throws BusinessRuleException if a reservation already exists for the given date and time
     */
    @Transactional
    public ReservationResponse create(CreateReservationRequest request) {
        if (reservationRepository.existsByDateAndTimeAndStatus(
                request.date(), request.time(), ReservationStatus.ACTIVE)) {
            throw new BusinessRuleException(DUPLICATE_SLOT_MESSAGE.formatted(request.date(), request.time()));
        }
        Reservation reservation = ReservationMapper.toEntity(request);
        reservation = reservationRepository.save(reservation);
        return ReservationMapper.toResponse(reservation);
    }

    /**
     * Cancels a reservation by its id.
     *
     * @param id the reservation id (must not be null)
     * @return the cancelled reservation as a response DTO
     * @throws BusinessRuleException if no reservation exists for the given id or it is already cancelled
     */
    @Transactional
    public ReservationResponse cancel(Long id) {
        Reservation reservation = reservationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(RESERVATION_NOT_FOUND_MESSAGE.formatted(id)));
        if (reservation.getStatus() == ReservationStatus.CANCELLED) {
            throw new BusinessRuleException(ALREADY_CANCELLED_MESSAGE.formatted(id));
        }
        reservation.setStatus(ReservationStatus.CANCELLED);
        reservation = reservationRepository.save(reservation);
        return ReservationMapper.toResponse(reservation);
    }
}

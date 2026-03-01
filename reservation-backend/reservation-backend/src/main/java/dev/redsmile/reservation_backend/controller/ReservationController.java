package dev.redsmile.reservation_backend.controller;

import dev.redsmile.reservation_backend.dto.request.CreateReservationRequest;
import dev.redsmile.reservation_backend.dto.response.ReservationResponse;
import dev.redsmile.reservation_backend.service.ReservationService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller for reservation operations.
 */
@RestController
@RequestMapping("/reservas")
public class ReservationController {

    private final ReservationService reservationService;

    public ReservationController(ReservationService reservationService) {
        this.reservationService = reservationService;
    }

    /**
     * Lists all reservations.
     *
     * @return list of all reservations (200 OK)
     */
    @GetMapping
    public ResponseEntity<List<ReservationResponse>> listAll() {
        List<ReservationResponse> reservations = reservationService.findAll();
        return ResponseEntity.ok(reservations);
    }

    /**
     * Creates a new reservation.
     *
     * @param request the reservation data (must not be null)
     * @return the created reservation (201 Created)
     */
    @PostMapping
    public ResponseEntity<ReservationResponse> create(@RequestBody CreateReservationRequest request) {
        ReservationResponse created = reservationService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    /**
     * Cancels a reservation by id.
     *
     * @param id the reservation id (must not be null)
     * @return the cancelled reservation (200 OK)
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<ReservationResponse> cancel(@PathVariable Long id) {
        ReservationResponse cancelled = reservationService.cancel(id);
        return ResponseEntity.ok(cancelled);
    }
}

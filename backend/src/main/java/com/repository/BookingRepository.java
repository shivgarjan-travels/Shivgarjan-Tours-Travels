
package com.shivgarjan.backend.repository;

import com.shivgarjan.backend.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookingRepository extends JpaRepository<Booking, Long> {

}

package com.parking.config;

import com.parking.model.ParkingSlot;
import com.parking.repository.ParkingRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initializeSlots(ParkingRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                for (int i = 1; i <= 10; i++) {
                    repository.save(new ParkingSlot(i));
                }
            }
        };
    }
}

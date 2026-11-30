package org.kafka_tks_erp.dto.orderV1;

import com.fasterxml.jackson.databind.JsonNode;
import java.util.List;

public record OrderV1CreatedPayloadDTO(
        JsonNode order,
        List<CreateOrderV1InventoryReservationDTO> inventory_reservation
) {}
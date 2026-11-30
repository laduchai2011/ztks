package org.kafka_tks_erp.dto.orderV1;

import java.time.OffsetDateTime;
import java.util.UUID;

public record OrderV1InventoryReservationDTO(
        UUID id,
        UUID order_v1_id,
        UUID product_id,
        Integer quantity,
        String status,
        OffsetDateTime update_time,
        OffsetDateTime create_time
) {}

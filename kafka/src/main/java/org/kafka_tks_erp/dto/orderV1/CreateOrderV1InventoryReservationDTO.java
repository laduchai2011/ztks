package org.kafka_tks_erp.dto.orderV1;

import java.util.UUID;

public record CreateOrderV1InventoryReservationDTO(
        UUID order_v1_id,
        UUID product_id,
        int quantity
) {}

package org.kafka_tks_erp.services.orderV1.inventory;

import org.kafka_tks_erp.dto.orderV1.CreateOrderV1InventoryReservationDTO;

import java.sql.*;
import java.util.*;

public class InventoryReservationService {

    /**
     * Gọi PostgreSQL function để tạo reservation.
     * Connection và transaction do Kafka Consumer quản lý.
     */
    public void reserve(
            Connection conn,
            UUID orderId,
            List<CreateOrderV1InventoryReservationDTO> items
    ) throws SQLException {

        if (conn == null) {
            throw new IllegalArgumentException("Connection is required");
        }

        if (orderId == null) {
            throw new IllegalArgumentException("Order ID is required");
        }

        if (items == null || items.isEmpty()) {
            throw new IllegalArgumentException("Items cannot be empty");
        }

        // Sắp xếp product_id để thứ tự gọi function nhất quán
        List<CreateOrderV1InventoryReservationDTO> sortedItems =
                new ArrayList<>(items);

        sortedItems.sort(
                Comparator.comparing(
                        CreateOrderV1InventoryReservationDTO::product_id
                )
        );

        String sql = """
            SELECT *
            FROM create_order_v1_inventory_reservation(
                ?::UUID,
                ?::UUID,
                ?::INTEGER
            )
            """;

        try (PreparedStatement ps = conn.prepareStatement(sql)) {

            for (CreateOrderV1InventoryReservationDTO item : sortedItems) {

                if (item == null
                        || item.product_id() == null
                        || item.quantity() <= 0) {
                    throw new IllegalArgumentException(
                            "Invalid inventory reservation item"
                    );
                }

                // Đảm bảo product thuộc đúng order trong Kafka event
                if (!orderId.equals(item.order_v1_id())) {
                    throw new IllegalArgumentException(
                            "Reservation order ID mismatch"
                    );
                }

                ps.setObject(1, item.order_v1_id());
                ps.setObject(2, item.product_id());
                ps.setInt(3, item.quantity());

                try (ResultSet rs = ps.executeQuery()) {
                    if (!rs.next()) {
                        throw new SQLException(
                                "CREATE_INVENTORY_RESERVATION_FAILED: "
                                        + item.product_id()
                        );
                    }
                }
            }
        }
    }
}

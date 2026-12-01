package org.kafka_tks_erp.services.orderV1.inventory;

import org.kafka_tks_erp.config.PostgresqlConfig;
import org.kafka_tks_erp.dto.orderV1.CreateOrderV1InventoryReservationDTO;

import java.sql.*;
import java.util.*;

public class InventoryReservationRepository {

    /**
     * Tạo reservation cho toàn bộ sản phẩm của một đơn hàng.
     * Repository tự quản lý Connection và Transaction.
     */
    public void createReservations(
            UUID order_v1_id,
            List<CreateOrderV1InventoryReservationDTO> items
    ) throws SQLException {

        if (order_v1_id == null) {
            throw new IllegalArgumentException("Order ID is required");
        }

        if (items == null || items.isEmpty()) {
            throw new IllegalArgumentException("Items cannot be empty");
        }

        // Gộp các sản phẩm trùng product_id
        Map<UUID, Integer> quantities = new HashMap<>();

        for (CreateOrderV1InventoryReservationDTO item : items) {

            if (item == null
                    || item.product_id() == null
                    || item.quantity() <= 0) {
                throw new IllegalArgumentException(
                        "Invalid inventory reservation item"
                );
            }

            if (!order_v1_id.equals(item.order_v1_id())) {
                throw new IllegalArgumentException(
                        "Reservation order ID mismatch"
                );
            }

            try {
                quantities.merge(
                        item.product_id(),
                        item.quantity(),
                        Math::addExact
                );
            } catch (ArithmeticException e) {
                throw new IllegalArgumentException(
                        "Reservation quantity overflow",
                        e
                );
            }
        }

        // Sắp xếp UUID để thứ tự gọi function nhất quán
        List<UUID> product_ids = quantities.keySet()
                .stream()
                .sorted()
                .toList();

        String sql = """
            SELECT *
            FROM create_order_v1_inventory_reservation(
                ?::UUID,
                ?::UUID,
                ?::INTEGER
            )
            """;

        try (Connection conn =
                     PostgresqlConfig.getDataSource().getConnection()) {

            conn.setAutoCommit(false);

            try (PreparedStatement ps = conn.prepareStatement(sql)) {

                for (UUID product_id : product_ids) {

                    ps.setObject(1, order_v1_id);
                    ps.setObject(2, product_id);
                    ps.setInt(3, quantities.get(product_id));

                    try (ResultSet rs = ps.executeQuery()) {

                        if (!rs.next()) {
                            throw new SQLException(
                                    "CREATE_INVENTORY_RESERVATION_FAILED: "
                                            + product_id
                            );
                        }
                    }
                }

                conn.commit();

            } catch (Exception e) {

                try {
                    conn.rollback();
                } catch (SQLException rollbackError) {
                    e.addSuppressed(rollbackError);
                }

                if (e instanceof SQLException sqlException) {
                    throw sqlException;
                }

                throw new SQLException(
                        "CREATE_INVENTORY_RESERVATION_FAILED",
                        e
                );
            }
        }
    }
}

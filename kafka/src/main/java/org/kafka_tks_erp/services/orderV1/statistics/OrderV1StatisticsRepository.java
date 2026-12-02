
package org.kafka_tks_erp.services.orderV1.statistics;

import org.kafka_tks_erp.config.PostgresqlConfig;

import java.sql.*;
import java.util.UUID;

public class OrderV1StatisticsRepository {

    /**
     * Tăng all_quantity của admin.
     * Nếu chưa có record thì tạo mới.
     */
    private void incrementAdminAllQuantity(
            Connection conn,
            UUID admin_account_id
    ) throws SQLException {

        String sql = """
            INSERT INTO public.order_v1_statistics_admin (
                admin_account_id,
                all_quantity
            )
            VALUES (?, 1)
            ON CONFLICT (admin_account_id)
            DO UPDATE SET
                all_quantity = order_v1_statistics_admin.all_quantity + 1,
                update_time = CURRENT_TIMESTAMP
            """;

        try (PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setObject(1, admin_account_id);

            ps.executeUpdate();
        }
    }

    /**
     * Tăng all_quantity của account.
     * Nếu chưa có record thì tạo mới.
     */
    private void incrementAccountAllQuantity(
            Connection conn,
            UUID account_id
    ) throws SQLException {

        String sql = """
            INSERT INTO public.order_v1_statistics_account (
                account_id,
                all_quantity
            )
            VALUES (?, 1)
            ON CONFLICT (account_id)
            DO UPDATE SET
                all_quantity = order_v1_statistics_account.all_quantity + 1,
                update_time = CURRENT_TIMESTAMP
            """;

        try (PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setObject(1, account_id);

            ps.executeUpdate();
        }
    }

    /**
     * Tăng thống kê đơn hàng cho admin và account.
     * Repository tự quản lý Connection và Transaction.
     */
    public void incrementAllQuantity(
            UUID admin_account_id,
            UUID created_account_id
    ) throws SQLException {

        if (admin_account_id == null || created_account_id == null) {
            throw new IllegalArgumentException(
                    "Admin account ID and created account ID are required"
            );
        }

        try (
                Connection conn = PostgresqlConfig
                        .getDataSource()
                        .getConnection()
        ) {

            conn.setAutoCommit(false);

            try {

                // Tăng thống kê admin
                incrementAdminAllQuantity(
                        conn,
                        admin_account_id
                );

                // Tăng thống kê account
                incrementAccountAllQuantity(
                        conn,
                        created_account_id
                );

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
                        "INCREMENT_ORDER_V1_STATISTICS_FAILED",
                        e
                );
            }
        }
    }
}

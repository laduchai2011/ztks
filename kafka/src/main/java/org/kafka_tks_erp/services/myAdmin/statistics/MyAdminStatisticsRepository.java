
package org.kafka_tks_erp.services.myAdmin.statistics;

import org.kafka_tks_erp.config.PostgresqlConfig;
import org.kafka_tks_erp.dto.myAdmin.MyAdminProcessedStatisticsDTO;

import java.sql.*;
import java.time.*;
import java.util.*;

public class MyAdminStatisticsRepository {

    private static final int BATCH_SIZE = 100;

    private static final ZoneId ZONE_ID =
            ZoneId.of("Asia/Ho_Chi_Minh");

    private static final String SELECT_PENDING_SQL = """
        SELECT
            ps.id,
            ps.is_processed,
            ps.old_status,
            ps.new_status,
            ps.my_admin_id,
            ps.processed_at,
            ps.create_time,
            ma.admin_account_id,
            ma.member_account_id
        FROM public.my_admin_processed_statistics ps
        INNER JOIN public.my_admin ma
            ON ma.id = ps.my_admin_id
        WHERE ps.is_processed = FALSE
        ORDER BY ps.create_time ASC, ps.id ASC
        LIMIT ?
        FOR UPDATE OF ps SKIP LOCKED
        """;

    /*
     * Kết hợp DTO của bảng processed với thông tin
     * admin/member lấy từ bảng my_admin.
     */
    private record StatisticsEvent(
            MyAdminProcessedStatisticsDTO processed,
            UUID admin_account_id,
            UUID member_account_id
    ) {}

    private record PeriodFlags(
            boolean this_week,
            boolean this_month,
            boolean last_week,
            boolean last_month
    ) {}

    private record StatisticsTarget(
            String table,
            String key_column,
            String second_key_column,
            String all_metric
    ) {}

    private static final Set<String> VALID_STATUSES = Set.of(
            "invited",
            "cancel_invited",
            "joined",
            "refused",
            "required_leave",
            "required_resignation",
            "leaved"
    );

    private static final Map<String, Set<String>> ALLOWED_TRANSITIONS =
            Map.of(
                    "invited", Set.of(
                            "joined",
                            "refused",
                            "cancel_invited"
                    ),

                    "cancel_invited", Set.of(
                            "invited"
                    ),

                    "joined", Set.of(
                            "required_leave",
                            "required_resignation"
                    ),

                    "required_leave", Set.of(
                            "joined",
                            "leaved"
                    ),

                    "required_resignation", Set.of(
                            "joined",
                            "leaved"
                    ),

                    "refused", Set.of(
                            "invited"
                    ),

                    "leaved", Set.of(
                            "invited"
                    )
            );

    private static final Map<String, String> STATUS_METRICS =
            Map.of(
                    "invited", "invited",
                    "joined", "joined",
                    "refused", "refused",
                    "required_leave", "required_leave",
                    "required_resignation", "required_resignation",
                    "leaved", "leaved"
            );

    private static final StatisticsTarget ADMIN_TARGET =
            new StatisticsTarget(
                    "public.my_admin_statistics_admin",
                    "admin_account_id",
                    null,
                    "all_members"
            );

    private static final StatisticsTarget MEMBER_TARGET =
            new StatisticsTarget(
                    "public.my_admin_statistics_member",
                    "member_account_id",
                    null,
                    "all_admins"
            );

    private static final StatisticsTarget ADMIN_MEMBER_TARGET =
            new StatisticsTarget(
                    "public.my_admin_statistics_admin_member",
                    "admin_account_id",
                    "member_account_id",
                    "all"
            );

    /**
     * Xử lý một batch event.
     */
    public int processBatch() throws SQLException {

        try (Connection conn = PostgresqlConfig
                .getDataSource()
                .getConnection()) {

            conn.setAutoCommit(false);

            try {
                List<StatisticsEvent> events =
                        getPendingEvents(conn);

                if (events.isEmpty()) {
                    conn.commit();
                    return 0;
                }

                for (StatisticsEvent event : events) {
                    processEvent(conn, event);
                }

                markAsProcessed(conn, events);

                conn.commit();

                return events.size();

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
                        "PROCESS_MY_ADMIN_STATISTICS_FAILED",
                        e
                );
            }
        }
    }

    /**
     * Lấy danh sách event chưa xử lý.
     */
    private List<StatisticsEvent> getPendingEvents(
            Connection conn
    ) throws SQLException {

        List<StatisticsEvent> events = new ArrayList<>();

        try (PreparedStatement ps =
                     conn.prepareStatement(SELECT_PENDING_SQL)) {

            ps.setInt(1, BATCH_SIZE);

            try (ResultSet rs = ps.executeQuery()) {

                while (rs.next()) {

                    MyAdminProcessedStatisticsDTO dto =
                            new MyAdminProcessedStatisticsDTO(
                                    rs.getObject("id", UUID.class),
                                    rs.getBoolean("is_processed"),
                                    rs.getString("old_status"),
                                    rs.getString("new_status"),
                                    rs.getObject("my_admin_id", UUID.class),
                                    rs.getObject(
                                            "processed_at",
                                            OffsetDateTime.class
                                    ),
                                    rs.getObject(
                                            "create_time",
                                            OffsetDateTime.class
                                    )
                            );

                    events.add(new StatisticsEvent(
                            dto,
                            rs.getObject("admin_account_id", UUID.class),
                            rs.getObject("member_account_id", UUID.class)
                    ));
                }
            }
        }

        return events;
    }

    /**
     * Xử lý một event cho cả 3 bảng thống kê.
     */
    private void processEvent(
            Connection conn,
            StatisticsEvent event
    ) throws SQLException {

        MyAdminProcessedStatisticsDTO dto = event.processed();

        if (dto.create_time() == null) {
            throw new SQLException("Event create_time is null");
        }

        validateTransition(
                dto.old_status(),
                dto.new_status()
        );

        PeriodFlags periods =
                calculatePeriods(dto.create_time());

        // Thống kê theo admin.
        applyStatistics(
                conn,
                ADMIN_TARGET,
                event.admin_account_id(),
                dto.old_status(),
                dto.new_status(),
                periods,
                null
        );

        // Thống kê theo member account.
        applyStatistics(
                conn,
                MEMBER_TARGET,
                event.member_account_id(),
                dto.old_status(),
                dto.new_status(),
                periods,
                null
        );

        // Thống kê theo cặp admin-member.
        applyStatistics(
                conn,
                ADMIN_MEMBER_TARGET,
                event.admin_account_id(),
                dto.old_status(),
                dto.new_status(),
                periods,
                event.member_account_id()
        );
    }

    /**
     * Kiểm tra status hợp lệ.
     */
    private void validateStatus(String status)
            throws SQLException {

        if (status == null || !VALID_STATUSES.contains(status)) {
            throw new SQLException(
                    "Invalid my_admin status: " + status
            );
        }
    }

    /**
     * Kiểm tra luồng chuyển trạng thái.
     */
    private void validateTransition(
            String old_status,
            String new_status
    ) throws SQLException {

        validateStatus(new_status);

        // Event tạo mới.
        if (old_status == null || old_status.isBlank()) {

            if (!"invited".equals(new_status)) {
                throw new SQLException(
                        "New my_admin must start with invited status"
                );
            }

            return;
        }

        validateStatus(old_status);

        Set<String> allowedTransitions =
                ALLOWED_TRANSITIONS.get(old_status);

        if (allowedTransitions == null
                || !allowedTransitions.contains(new_status)) {

            throw new SQLException(
                    "Invalid my_admin status transition: "
                            + old_status + " -> " + new_status
            );
        }
    }

    /**
     * Cập nhật thống kê.
     */
    private void applyStatistics(
            Connection conn,
            StatisticsTarget target,
            UUID account_id,
            String old_status,
            String new_status,
            PeriodFlags periods,
            UUID member_account_id
    ) throws SQLException {

        if (account_id == null) {
            throw new SQLException(
                    "Statistics account ID is null"
            );
        }

        boolean is_new = old_status == null
                || old_status.isBlank();

        // Quan hệ mới: tăng tổng số quan hệ.
        if (is_new) {

            incrementAll(
                    conn,
                    target,
                    account_id,
                    periods,
                    member_account_id
            );

        } else {

            // Giảm trạng thái cũ.
            adjustStatus(
                    conn,
                    target,
                    account_id,
                    old_status,
                    -1,
                    member_account_id
            );
        }

        // Tăng trạng thái mới.
        adjustStatus(
                conn,
                target,
                account_id,
                new_status,
                1,
                member_account_id
        );

        // Ghi nhận số lượng sự kiện trạng thái mới theo tuần/tháng.
        String metric = STATUS_METRICS.get(new_status);

        if (metric != null) {
            incrementPeriodStatistics(
                    conn,
                    target,
                    account_id,
                    metric,
                    periods,
                    member_account_id
            );
        }
    }

    /**
     * Tăng tổng số quan hệ.
     */
    private void incrementAll(
            Connection conn,
            StatisticsTarget target,
            UUID account_id,
            PeriodFlags periods,
            UUID member_account_id
    ) throws SQLException {

        upsertDelta(
                conn,
                target,
                account_id,
                target.all_metric(),
                1,
                member_account_id
        );

        if (periods.this_week()) {
            upsertDelta(
                    conn,
                    target,
                    account_id,
                    target.all_metric() + "_this_week",
                    1,
                    member_account_id
            );
        }

        if (periods.this_month()) {
            upsertDelta(
                    conn,
                    target,
                    account_id,
                    target.all_metric() + "_this_month",
                    1,
                    member_account_id
            );
        }

        if (periods.last_week()) {
            upsertDelta(
                    conn,
                    target,
                    account_id,
                    target.all_metric() + "_last_week",
                    1,
                    member_account_id
            );
        }

        if (periods.last_month()) {
            upsertDelta(
                    conn,
                    target,
                    account_id,
                    target.all_metric() + "_last_month",
                    1,
                    member_account_id
            );
        }
    }

    /**
     * Tăng hoặc giảm số lượng trạng thái hiện tại.
     */
    private void adjustStatus(
            Connection conn,
            StatisticsTarget target,
            UUID account_id,
            String status,
            int delta,
            UUID member_account_id
    ) throws SQLException {

        String metric = STATUS_METRICS.get(status);

        // cancel_invited không có metric riêng.
        if (metric == null) {
            return;
        }

        String column = getStatusColumn(target, metric);

        upsertDelta(
                conn,
                target,
                account_id,
                column,
                delta,
                member_account_id
        );
    }

    /**
     * Lấy tên cột trạng thái theo bảng thống kê.
     */
    private String getStatusColumn(
            StatisticsTarget target,
            String metric
    ) {

        if (target == ADMIN_TARGET) {
            return metric + "_members";
        }

        if (target == MEMBER_TARGET) {
            return metric + "_admins";
        }

        return metric;
    }

    /**
     * Tăng thống kê tuần/tháng cho trạng thái mới.
     */
    private void incrementPeriodStatistics(
            Connection conn,
            StatisticsTarget target,
            UUID account_id,
            String metric,
            PeriodFlags periods,
            UUID member_account_id
    ) throws SQLException {

        String column = getStatusColumn(target, metric);

        if (periods.this_week()) {
            upsertDelta(
                    conn,
                    target,
                    account_id,
                    column + "_this_week",
                    1,
                    member_account_id
            );
        }

        if (periods.this_month()) {
            upsertDelta(
                    conn,
                    target,
                    account_id,
                    column + "_this_month",
                    1,
                    member_account_id
            );
        }

        if (periods.last_week()) {
            upsertDelta(
                    conn,
                    target,
                    account_id,
                    column + "_last_week",
                    1,
                    member_account_id
            );
        }

        if (periods.last_month()) {
            upsertDelta(
                    conn,
                    target,
                    account_id,
                    column + "_last_month",
                    1,
                    member_account_id
            );
        }
    }

    /**
     * UPSERT tăng/giảm metric.
     */
    private void upsertDelta(
            Connection conn,
            StatisticsTarget target,
            UUID account_id,
            String metric,
            int delta,
            UUID member_account_id
    ) throws SQLException {

        if (!isAllowedMetric(target, metric)) {
            throw new SQLException(
                    "Invalid statistics metric: " + metric
            );
        }

        boolean is_pair = target.second_key_column() != null;

        if (is_pair && member_account_id == null) {
            throw new SQLException(
                    "Member account ID is required"
            );
        }

        String sql;

        if (is_pair) {

            sql = """
                INSERT INTO %s AS current_stats (
                    %s,
                    %s,
                    "%s"
                )
                VALUES (?, ?, ?)
                ON CONFLICT (%s, %s)
                DO UPDATE SET
                    "%s" = current_stats."%s" + EXCLUDED."%s",
                    update_time = CURRENT_TIMESTAMP
                """.formatted(
                    target.table(),
                    target.key_column(),
                    target.second_key_column(),
                    metric,
                    target.key_column(),
                    target.second_key_column(),
                    metric,
                    metric,
                    metric
            );

        } else {

            sql = """
                INSERT INTO %s AS current_stats (
                    %s,
                    "%s"
                )
                VALUES (?, ?)
                ON CONFLICT (%s)
                DO UPDATE SET
                    "%s" = current_stats."%s" + EXCLUDED."%s",
                    update_time = CURRENT_TIMESTAMP
                """.formatted(
                    target.table(),
                    target.key_column(),
                    metric,
                    target.key_column(),
                    metric,
                    metric,
                    metric
            );
        }

        try (PreparedStatement ps = conn.prepareStatement(sql)) {

            if (is_pair) {
                ps.setObject(1, account_id);
                ps.setObject(2, member_account_id);
                ps.setInt(3, delta);
            } else {
                ps.setObject(1, account_id);
                ps.setInt(2, delta);
            }

            ps.executeUpdate();
        }
    }

    /**
     * Kiểm tra tên cột metric hợp lệ.
     */
    private boolean isAllowedMetric(
            StatisticsTarget target,
            String metric
    ) {

        Set<String> metrics = new HashSet<>();

        for (String status_metric : STATUS_METRICS.values()) {

            String name = getStatusColumn(
                    target,
                    status_metric
            );

            addMetricWithPeriods(metrics, name);
        }

        addMetricWithPeriods(
                metrics,
                target.all_metric()
        );

        return metrics.contains(metric);
    }

    /**
     * Đăng ký metric và các cột tuần/tháng.
     */
    private void addMetricWithPeriods(
            Set<String> metrics,
            String name
    ) {

        metrics.add(name);
        metrics.add(name + "_this_week");
        metrics.add(name + "_this_month");
        metrics.add(name + "_last_week");
        metrics.add(name + "_last_month");
    }

    /**
     * Xác định event thuộc tuần/tháng nào.
     * Tuần bắt đầu từ thứ Hai.
     */
    private PeriodFlags calculatePeriods(
            OffsetDateTime create_time
    ) {

        LocalDate event_date = create_time
                .atZoneSameInstant(ZONE_ID)
                .toLocalDate();

        LocalDate today = LocalDate.now(ZONE_ID);

        LocalDate this_week_start =
                today.with(DayOfWeek.MONDAY);

        LocalDate last_week_start =
                this_week_start.minusWeeks(1);

        LocalDate this_month_start =
                today.withDayOfMonth(1);

        LocalDate last_month_start =
                this_month_start.minusMonths(1);

        return new PeriodFlags(

                !event_date.isBefore(this_week_start)
                        && !event_date.isAfter(today),

                !event_date.isBefore(this_month_start)
                        && !event_date.isAfter(today),

                !event_date.isBefore(last_week_start)
                        && event_date.isBefore(this_week_start),

                !event_date.isBefore(last_month_start)
                        && event_date.isBefore(this_month_start)
        );
    }

    /**
     * Đánh dấu các event đã xử lý.
     */
    private void markAsProcessed(
            Connection conn,
            List<StatisticsEvent> events
    ) throws SQLException {

        String sql = """
            UPDATE public.my_admin_processed_statistics
            SET
                is_processed = TRUE,
                processed_at = CURRENT_TIMESTAMP
            WHERE id = ?
              AND is_processed = FALSE
            """;

        try (PreparedStatement ps =
                     conn.prepareStatement(sql)) {

            for (StatisticsEvent event : events) {

                ps.setObject(
                        1,
                        event.processed().id()
                );

                ps.addBatch();
            }

            ps.executeBatch();
        }
    }
}

package org.kafka_tks_erp.dto.myAdmin;

import java.time.OffsetDateTime;
import java.util.UUID;

public record MyAdminProcessedStatisticsDTO(
        UUID id,
        Boolean is_processed,
        String old_status,
        String new_status,
        UUID my_admin_id,
        OffsetDateTime processed_at,
        OffsetDateTime create_time
) {}
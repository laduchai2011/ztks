
package org.kafka_tks_erp.dto.orderV1;

import com.fasterxml.jackson.databind.JsonNode;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;

public record OrderV1DTO(

        UUID id,

        String title,
        String content,

        JsonNode images,
        JsonNode videos,

        BigDecimal money,
        BigDecimal paid_money,

        String idempotency_key,

        String type,
        String status,

        List<String> process,

        boolean is_pay,
        boolean is_delete,

        UUID sales_team_id,
        UUID store_team_id,
        UUID customer_v1_id,
        UUID created_account_id,
        UUID received_account_id,
        UUID admin_account_id,

        OffsetDateTime update_time,
        OffsetDateTime create_time

) {}

package org.kafka_tks_erp.dto.orderV1;

import java.time.OffsetDateTime;
import java.util.UUID;

public record OrderV1StatisticsAdminDTO(
        UUID id,

        Integer all_quantity,
        Integer all_quantity_this_week,
        Integer all_quantity_this_month,
        Integer all_quantity_last_week,
        Integer all_quantity_last_month,

        Integer finished_quantity,
        Integer finished_quantity_this_week,
        Integer finished_quantity_this_month,
        Integer finished_quantity_last_week,
        Integer finished_quantity_last_month,

        Integer processing_quantity,
        Integer processing_quantity_this_week,
        Integer processing_quantity_this_month,
        Integer processing_quantity_last_week,
        Integer processing_quantity_last_month,

        Integer failure_quantity,
        Integer failure_quantity_this_week,
        Integer failure_quantity_this_month,
        Integer failure_quantity_last_week,
        Integer failure_quantity_last_month,

        Integer deleted_quantity,
        Integer deleted_quantity_this_week,
        Integer deleted_quantity_this_month,
        Integer deleted_quantity_last_week,
        Integer deleted_quantity_last_month,

        Integer all_money,
        Integer all_money_this_week,
        Integer all_money_this_month,
        Integer all_money_last_week,
        Integer all_money_last_month,

        Integer all_money_not_pay,
        Integer all_money_not_pay_this_week,
        Integer all_money_not_pay_this_month,
        Integer all_money_not_pay_last_week,
        Integer all_money_not_pay_last_month,

        UUID admin_account_id,

        OffsetDateTime update_time,
        OffsetDateTime create_time
) {}

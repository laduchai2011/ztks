package org.kafka_tks_erp.services.orderV1.statistics;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;

import org.apache.kafka.clients.consumer.KafkaConsumer;

import org.kafka_tks_erp.config.EnvironmentConfig;
import org.kafka_tks_erp.config.KafkaConsumerConfig;

import org.kafka_tks_erp.dto.orderV1.OrderV1CreatedPayloadDTO;
import org.kafka_tks_erp.services.kafka.ProcessedKafkaEventService;

import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.UUID;

public class OrderV1StatisticsConsumer implements Runnable {

    private static final String PREFIX =
            EnvironmentConfig.getEnv("PREFIX");

    private static final String TOPIC =
            "order_events" + PREFIX;

    private static final String GROUP_ID =
            "order-v1-statistics" + PREFIX;

    private static final String EVENT_TYPE =
            "order_v1_created";

    private final ProcessedKafkaEventService processedEventService =
            new ProcessedKafkaEventService();

    private final OrderV1StatisticsRepository orderV1StatisticsRepository =
            new OrderV1StatisticsRepository();

    private static final ObjectMapper objectMapper = createObjectMapper();

    private static ObjectMapper createObjectMapper() {

        ObjectMapper mapper = new ObjectMapper();

        mapper.registerModule(new JavaTimeModule());

        mapper.disable(
                SerializationFeature.WRITE_DATES_AS_TIMESTAMPS
        );

        return mapper;
    }

    @Override
    public void run() {

        KafkaConsumer<String, String> consumer =
                new KafkaConsumer<>(
                        KafkaConsumerConfig.createProperties(GROUP_ID)
                );

        try (consumer) {

            consumer.subscribe(
                    Collections.singletonList(TOPIC)
            );

            while (!Thread.currentThread().isInterrupted()) {

                var records = consumer.poll(
                        java.time.Duration.ofMillis(1000)
                );

                for (var record : records) {

                    var eventIdHeader =
                            record.headers().lastHeader("event_id");

                    var eventTypeHeader =
                            record.headers().lastHeader("event_type");

                    if (eventIdHeader == null || eventTypeHeader == null) {
                        throw new IllegalArgumentException(
                                "Missing event_id or event_type header"
                        );
                    }

                    String event_id = new String(
                            eventIdHeader.value(),
                            StandardCharsets.UTF_8
                    );

                    String event_type = new String(
                            eventTypeHeader.value(),
                            StandardCharsets.UTF_8
                    );

                    if (EVENT_TYPE.equals(event_type)) {

                        try {

                            OrderV1CreatedPayloadDTO payload =
                                    objectMapper.readValue(
                                            record.value(),
                                            OrderV1CreatedPayloadDTO.class
                                    );

                            JsonNode order = payload.order();

                            if (order == null) {
                                throw new IllegalArgumentException(
                                        "Order data is missing from payload"
                                );
                            }

                            if (order.get("admin_account_id") == null
                                    || order.get("created_account_id") == null) {

                                throw new IllegalArgumentException(
                                        "Admin account ID or created account ID is missing"
                                );
                            }

                            UUID admin_account_id = UUID.fromString(
                                    order.get("admin_account_id").asText()
                            );

                            UUID created_account_id = UUID.fromString(
                                    order.get("created_account_id").asText()
                            );

                            // Repository tự quản lý PostgreSQL transaction.
                            orderV1StatisticsRepository.incrementAllQuantity(
                                    admin_account_id,
                                    created_account_id
                            );

                            // Đăng ký event sau khi cập nhật thống kê thành công.
                            boolean registered =
                                    processedEventService.register(
                                            GROUP_ID,
                                            event_id,
                                            event_type,
                                            record.topic()
                                    );

                            if (!registered) {
                                System.out.println(
                                        "Event already registered: " + event_id
                                );
                            }

                        } catch (Exception e) {

                            throw new RuntimeException(
                                    "Failed to process order statistics event: "
                                            + event_id,
                                    e
                            );
                        }
                    }
                }

                // Commit offset sau khi xử lý thành công batch.
                consumer.commitSync();
            }
        }
    }
}

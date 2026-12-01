
package org.kafka_tks_erp.services.orderV1.inventory;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
//import com.fasterxml.jackson.databind.PropertyNamingStrategies;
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

public class InventoryReservationConsumer implements Runnable {

    private static final String PREFIX =
            EnvironmentConfig.getEnv("PREFIX");

    private static final String TOPIC =
            "order_events" + PREFIX;

    private static final String GROUP_ID =
            "ztks-order-v1-inventory-reservation" + PREFIX;

    private static final String EVENT_TYPE =
            "order_v1_created";

    private final ProcessedKafkaEventService processedEventService =
            new ProcessedKafkaEventService();

    private final InventoryReservationRepository inventoryReservationRepository =
            new InventoryReservationRepository();

    private static final ObjectMapper objectMapper = createObjectMapper();

    private static ObjectMapper createObjectMapper() {

        ObjectMapper mapper = new ObjectMapper();

//        mapper.setPropertyNamingStrategy(
//                PropertyNamingStrategies.SNAKE_CASE
//        );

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

                            if (order == null || order.get("id") == null) {
                                throw new IllegalArgumentException(
                                        "Order ID is missing from payload"
                                );
                            }

                            UUID order_id = UUID.fromString(
                                    order.get("id").asText()
                            );

                            // Repository tự quản lý PostgreSQL transaction.
                            inventoryReservationRepository.createReservations(
                                    order_id,
                                    payload.inventory_reservation()
                            );

                            // Chỉ đăng ký event sau khi reservation thành công.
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
                                    "Failed to process inventory reservation event: "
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

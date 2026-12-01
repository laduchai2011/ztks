package org.kafka_tks_erp.services.orderV1.OrderV1FromPgToElastic;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.PropertyNamingStrategies;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;

import org.apache.kafka.clients.consumer.ConsumerRecord;
import org.apache.kafka.clients.consumer.KafkaConsumer;

import org.kafka_tks_erp.config.EnvironmentConfig;
import org.kafka_tks_erp.config.KafkaConsumerConfig;

import org.kafka_tks_erp.dto.orderV1.OrderV1DTO;

import org.kafka_tks_erp.elastic.orderV1.ElasticOrderV1Service;
import org.kafka_tks_erp.services.kafka.ProcessedKafkaEventService;

import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.Collections;

public class OrderV1ConsumerPgToElasTic implements Runnable {

    private static final String prefix =
            EnvironmentConfig.getEnv("PREFIX");

    private static final String TOPIC =
            "order_events" + prefix;

    private static final String GROUP_ID =
            "order-v1-elastic" + prefix;

    private final ProcessedKafkaEventService processedEventService =
            new ProcessedKafkaEventService();

    private final ObjectMapper objectMapper = createObjectMapper();

    private final ElasticOrderV1Service elasticOrderV1Service =
            new ElasticOrderV1Service();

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
                        Duration.ofMillis(1000)
                );

                for (ConsumerRecord<String, String> record : records) {

                    String event_id = getHeader(record, "event_id");
                    String event_type = getHeader(record, "event_type");

                    if (event_id == null || event_type == null) {
                        throw new RuntimeException(
                                "Missing event_id or event_type header"
                        );
                    }

                    System.out.println(
                            "Topic: " + record.topic()
                                    + " | Event: " + event_type
                                    + " | Event ID: " + event_id
                    );

                    try {

                        boolean handled = false;

                        switch (event_type) {

                            // =====================================
                            // CREATE / EDIT / RESTORE ORDER
                            // =====================================

                            case "order_v1_created":
                            case "order_v1_edited":
                            case "order_v1_re_deleted": {

                                OrderV1DTO order =
                                        objectMapper.readValue(
                                                record.value(),
                                                OrderV1DTO.class
                                        );

                                elasticOrderV1Service.create(
                                        order.id().toString(),
                                        order.admin_account_id().toString(),
                                        buildSearchContent(
                                                order.title(),
                                                order.content()
                                        ),
                                        order.type(),
                                        order.status(),
                                        order.is_delete()
                                );

                                handled = true;
                                break;
                            }

                            // =====================================
                            // DELETE ORDER
                            // =====================================

                            case "order_v1_deleted": {

                                OrderV1DTO order =
                                        objectMapper.readValue(
                                                record.value(),
                                                OrderV1DTO.class
                                        );

                                elasticOrderV1Service.delete(
                                        order.id().toString()
                                );

                                handled = true;
                                break;
                            }

                            default:

                                System.out.println(
                                        "Unsupported event type: " + event_type
                                );

                                break;
                        }

                        // =====================================
                        // REGISTER PROCESSED EVENT
                        // =====================================

                        if (handled) {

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
                        }

                    } catch (Exception e) {

                        System.err.println(
                                "Failed to process order event: "
                                        + event_id
                                        + " | Type: "
                                        + event_type
                        );

                        throw new RuntimeException(e);
                    }
                }

                consumer.commitSync();
            }

        } catch (Exception e) {

            System.err.println(
                    "OrderV1ConsumerPgToElasTic stopped because of an error"
            );

            e.printStackTrace();

            throw new RuntimeException(e);
        }
    }

    // =====================================
    // OBJECT MAPPER
    // =====================================

    private static ObjectMapper createObjectMapper() {

        ObjectMapper objectMapper = new ObjectMapper();

        objectMapper.setPropertyNamingStrategy(
                PropertyNamingStrategies.SNAKE_CASE
        );

        objectMapper.registerModule(new JavaTimeModule());

        objectMapper.disable(
                SerializationFeature.WRITE_DATES_AS_TIMESTAMPS
        );

        return objectMapper;
    }

    // =====================================
    // GET KAFKA HEADER
    // =====================================

    private String getHeader(
            ConsumerRecord<String, String> record,
            String headerName
    ) {

        var header = record.headers().lastHeader(headerName);

        if (header == null || header.value() == null) {
            return null;
        }

        return new String(
                header.value(),
                StandardCharsets.UTF_8
        );
    }

    // =====================================
    // BUILD SEARCH CONTENT
    // =====================================

    private String buildSearchContent(
            String title,
            String content
    ) {

        StringBuilder searchContent = new StringBuilder();

        if (title != null && !title.isBlank()) {
            searchContent.append(title);
        }

        if (content != null && !content.isBlank()) {

            if (!searchContent.isEmpty()) {
                searchContent.append(" ");
            }

            searchContent.append(content);
        }

        return searchContent.toString();
    }
}

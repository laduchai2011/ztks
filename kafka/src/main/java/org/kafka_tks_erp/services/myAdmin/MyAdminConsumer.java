package org.kafka_tks_erp.services.myAdmin;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.PropertyNamingStrategies;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;

import org.kafka_tks_erp.config.EnvironmentConfig;
import org.kafka_tks_erp.config.KafkaConsumerConfig;
import org.apache.kafka.clients.consumer.KafkaConsumer;

import org.kafka_tks_erp.dto.myAdmin.MyAdminDTO;
import org.kafka_tks_erp.elastic.myAdmin.ElasticMyAdminService;
import org.kafka_tks_erp.services.kafka.ProcessedKafkaEventService;

import java.nio.charset.StandardCharsets;
import java.util.Collections;

public class MyAdminConsumer implements Runnable {

    private static final String prefix =
            EnvironmentConfig.getEnv("PREFIX");

    private static final String TOPIC =
            "my_admin_events" + prefix;

    private static final String GROUP_ID =
            "my-admin-elastic" + prefix;

    private final ProcessedKafkaEventService processedEventService =
            new ProcessedKafkaEventService();

    private static final ObjectMapper objectMapper = createObjectMapper();

    // ==========================================
    // OBJECT MAPPER
    // ==========================================

    private static ObjectMapper createObjectMapper() {

        ObjectMapper mapper = new ObjectMapper();

        mapper.setPropertyNamingStrategy(
                PropertyNamingStrategies.SNAKE_CASE
        );

        mapper.registerModule(new JavaTimeModule());

        mapper.disable(
                SerializationFeature.WRITE_DATES_AS_TIMESTAMPS
        );

        return mapper;
    }

    // ==========================================
    // REGISTER EVENT
    // ==========================================

    private void registerEvent(
            String event_id,
            String event_type,
            String topic
    ) throws Exception {

        boolean registered = processedEventService.register(
                GROUP_ID,
                event_id,
                event_type,
                topic
        );

        if (!registered) {
            System.out.println(
                    "Event already registered: " + event_id
            );
        }
    }

    // ==========================================
    // CONVERT DTO TO ELASTIC DOCUMENT
    // ==========================================

    private ElasticMyAdminService.MyAdminDocument toDocument(
            MyAdminDTO myAdmin
    ) {

        String search_content =
                myAdmin.title();

        return new ElasticMyAdminService.MyAdminDocument(
                myAdmin.id().toString(),
                myAdmin.admin_account_id().toString(),
                myAdmin.member_account_id().toString(),
                search_content,
                myAdmin.office(),
                myAdmin.type(),
                myAdmin.status(),
                myAdmin.is_lock(),
                myAdmin.is_delete(),
                myAdmin.create_time().toString(),
                myAdmin.update_time().toString()
        );
    }

    // ==========================================
    // PROCESS EVENT
    // ==========================================

    private void processEvent(
            String event_id,
            String event_type,
            String payload,
            String topic,
            ElasticMyAdminService elasticMyAdminService
    ) throws Exception {

        switch (event_type) {

            // ==================================
            // CREATE / EDIT / RESTORE
            // ==================================

            case "my_admin_upsert": {

                MyAdminDTO myAdmin = objectMapper.readValue(
                        payload,
                        MyAdminDTO.class
                );

                elasticMyAdminService.create(
                        toDocument(myAdmin)
                );

                registerEvent(
                        event_id,
                        event_type,
                        topic
                );

                break;
            }

            // ==================================
            // DELETE
            // ==================================

            case "my_admin_deleted": {

                MyAdminDTO myAdmin = objectMapper.readValue(
                        payload,
                        MyAdminDTO.class
                );

                elasticMyAdminService.delete(
                        myAdmin.id().toString()
                );

                registerEvent(
                        event_id,
                        event_type,
                        topic
                );

                break;
            }

            // ==================================
            // UNDELETE
            // ==================================

            case "my_admin_un_delete": {

                MyAdminDTO myAdmin = objectMapper.readValue(
                        payload,
                        MyAdminDTO.class
                );

                elasticMyAdminService.undelete(
                        myAdmin.id().toString()
                );

                registerEvent(
                        event_id,
                        event_type,
                        topic
                );

                break;
            }

            // ==================================
            // LOCK
            // ==================================

            case "my_admin_locked": {

                MyAdminDTO myAdmin = objectMapper.readValue(
                        payload,
                        MyAdminDTO.class
                );

                elasticMyAdminService.lock(
                        myAdmin.id().toString()
                );

                registerEvent(
                        event_id,
                        event_type,
                        topic
                );

                break;
            }

            // ==================================
            // UNLOCK
            // ==================================

            case "my_admin_unlocked": {

                MyAdminDTO myAdmin = objectMapper.readValue(
                        payload,
                        MyAdminDTO.class
                );

                elasticMyAdminService.unlock(
                        myAdmin.id().toString()
                );

                registerEvent(
                        event_id,
                        event_type,
                        topic
                );

                break;
            }

            default:

                break;
        }
    }

    // ==========================================
    // CONSUMER
    // ==========================================

    @Override
    public void run() {

        KafkaConsumer<String, String> consumer =
                new KafkaConsumer<>(
                        KafkaConsumerConfig.createProperties(GROUP_ID)
                );

        ElasticMyAdminService elasticMyAdminService =
                new ElasticMyAdminService();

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

                    if (eventIdHeader == null ||
                            eventTypeHeader == null) {

                        throw new RuntimeException(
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

                    try {

                        processEvent(
                                event_id,
                                event_type,
                                record.value(),
                                record.topic(),
                                elasticMyAdminService
                        );

                    } catch (Exception e) {

                        throw new RuntimeException(
                                "MyAdmin event processing failed: "
                                        + event_id
                                        + " | "
                                        + event_type,
                                e
                        );
                    }
                }

                consumer.commitSync();
            }

        }
    }
}

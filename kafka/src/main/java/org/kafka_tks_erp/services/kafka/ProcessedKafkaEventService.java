
package org.kafka_tks_erp.services.kafka;

import org.kafka_tks_erp.config.PostgresqlConfig;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

public class ProcessedKafkaEventService {

    private static final String SQL = """
        SELECT register_processed_kafka_event(
            ?,
            ?::UUID,
            ?,
            ?
        )
    """;

    public boolean register(
            String consumer_name,
            String event_id,
            String event_type,
            String topic
    ) throws Exception {

        try (
                Connection connection =
                        PostgresqlConfig.getDataSource().getConnection();

                PreparedStatement statement =
                        connection.prepareStatement(SQL)
        ) {

            statement.setString(1, consumer_name);
            statement.setString(2, event_id);
            statement.setString(3, event_type);
            statement.setString(4, topic);

            try (ResultSet result = statement.executeQuery()) {

                if (result.next()) {
                    return result.getBoolean(1);
                }
            }
        }

        throw new RuntimeException(
                "Cannot register processed Kafka event: " + event_id
        );
    }
}

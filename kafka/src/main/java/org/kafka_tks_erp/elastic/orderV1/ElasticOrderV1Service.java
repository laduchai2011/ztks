package org.kafka_tks_erp.elastic.orderV1;

import co.elastic.clients.elasticsearch.ElasticsearchClient;
import co.elastic.clients.elasticsearch.core.IndexResponse;
import co.elastic.clients.elasticsearch.core.UpdateResponse;
import co.elastic.clients.elasticsearch.core.BulkResponse;

import org.kafka_tks_erp.config.ElasticsearchConfig;
import org.kafka_tks_erp.config.EnvironmentConfig;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class ElasticOrderV1Service {

    private static final String prefix =
            EnvironmentConfig.getEnv("PREFIX");

    private static final String INDEX = "order_v1" + prefix;

    private final ElasticsearchClient client;

    public ElasticOrderV1Service() {
        this.client = ElasticsearchConfig.getClient();
    }

    // ==========================================
    // DOCUMENT MODEL
    // ==========================================

    public static class OrderV1Document {

        public String id;
        public String admin_account_id;
        public String search_content;
        public String type;
        public String status;
        public Boolean is_delete;

        public OrderV1Document(
                String id,
                String admin_account_id,
                String search_content,
                String type,
                String status,
                Boolean is_delete
        ) {
            this.id = id;
            this.admin_account_id = admin_account_id;
            this.search_content = search_content;
            this.type = type;
            this.status = status;
            this.is_delete = is_delete;
        }
    }

    // ==========================================
    // VALIDATION
    // ==========================================

    private void validateDocument(OrderV1Document order) {

        if (order == null) {
            throw new IllegalArgumentException(
                    "Order cannot be null"
            );
        }

        if (order.id == null || order.id.isBlank()) {
            throw new IllegalArgumentException(
                    "Order id cannot be null or empty"
            );
        }

        if (order.admin_account_id == null ||
                order.admin_account_id.isBlank()) {
            throw new IllegalArgumentException(
                    "admin_account_id cannot be null or empty"
            );
        }

        if (order.search_content == null) {
            throw new IllegalArgumentException(
                    "search_content cannot be null"
            );
        }

        if (order.type == null || order.type.isBlank()) {
            throw new IllegalArgumentException(
                    "type cannot be null or empty"
            );
        }

        if (order.status == null || order.status.isBlank()) {
            throw new IllegalArgumentException(
                    "status cannot be null or empty"
            );
        }

        if (order.is_delete == null) {
            throw new IllegalArgumentException(
                    "is_delete cannot be null"
            );
        }
    }

    // ==========================================
    // DOCUMENT MAPPING
    // ==========================================

    private Map<String, Object> toDocument(
            OrderV1Document order
    ) {

        validateDocument(order);

        Map<String, Object> document = new HashMap<>();

        document.put("admin_account_id", order.admin_account_id);
        document.put("search_content", order.search_content);
        document.put("type", order.type);
        document.put("status", order.status);
        document.put("is_delete", order.is_delete);

        return document;
    }

    // ==========================================
    // CREATE
    // ==========================================

    public IndexResponse create(
            String id,
            String admin_account_id,
            String search_content,
            String type,
            String status,
            Boolean is_delete
    ) throws Exception {

        OrderV1Document order = new OrderV1Document(
                id,
                admin_account_id,
                search_content,
                type,
                status,
                is_delete
        );

        return client.index(i -> i
                .index(INDEX)
                .id(id)
                .document(toDocument(order))
        );
    }

    // ==========================================
    // CREATE BATCH
    // ==========================================

    public BulkResponse createBatch(
            List<OrderV1Document> orders
    ) throws Exception {

        if (orders == null || orders.isEmpty()) {
            throw new IllegalArgumentException(
                    "Orders list cannot be empty"
            );
        }

        // Validate toàn bộ trước khi gửi Bulk request
        for (OrderV1Document order : orders) {
            validateDocument(order);
        }

        return client.bulk(b -> {

            b.index(INDEX);

            for (OrderV1Document order : orders) {

                b.operations(op -> op
                        .index(idx -> idx
                                .id(order.id)
                                .document(toDocument(order))
                        )
                );
            }

            return b;
        });
    }

    // ==========================================
    // UPDATE
    // ==========================================

    public UpdateResponse<Map> update(
            String id,
            String admin_account_id,
            String search_content,
            String type,
            String status,
            Boolean is_delete
    ) throws Exception {

        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException(
                    "Order id cannot be null or empty"
            );
        }

        Map<String, Object> document = new HashMap<>();

        if (admin_account_id != null) {
            document.put("admin_account_id", admin_account_id);
        }

        if (search_content != null) {
            document.put("search_content", search_content);
        }

        if (type != null) {
            document.put("type", type);
        }

        if (status != null) {
            document.put("status", status);
        }

        if (is_delete != null) {
            document.put("is_delete", is_delete);
        }

        if (document.isEmpty()) {
            throw new IllegalArgumentException(
                    "No fields to update"
            );
        }

        return client.update(u -> u
                        .index(INDEX)
                        .id(id)
                        .doc(document),
                Map.class
        );
    }

    // ==========================================
    // SOFT DELETE
    // ==========================================

    public UpdateResponse<Map> delete(
            String id
    ) throws Exception {

        return client.update(u -> u
                        .index(INDEX)
                        .id(id)
                        .doc(Map.of("is_delete", true)),
                Map.class
        );
    }

    // ==========================================
    // RESTORE
    // ==========================================

    public UpdateResponse<Map> restore(
            String id
    ) throws Exception {

        return client.update(u -> u
                        .index(INDEX)
                        .id(id)
                        .doc(Map.of("is_delete", false)),
                Map.class
        );
    }
}

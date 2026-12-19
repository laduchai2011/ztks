
package org.kafka_tks_erp.elastic.myAdmin;

import co.elastic.clients.elasticsearch.ElasticsearchClient;
import co.elastic.clients.elasticsearch.core.IndexResponse;
import co.elastic.clients.elasticsearch.core.UpdateResponse;
import co.elastic.clients.elasticsearch.core.BulkResponse;

import org.kafka_tks_erp.config.ElasticsearchConfig;
import org.kafka_tks_erp.config.EnvironmentConfig;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class ElasticMyAdminService {

    private static final String prefix =
            EnvironmentConfig.getEnv("PREFIX");

    private static final String INDEX = "my_admin" + prefix;

    private final ElasticsearchClient client;

    public ElasticMyAdminService() {
        this.client = ElasticsearchConfig.getClient();
    }

    // ==========================================
    // DOCUMENT MODEL
    // ==========================================

    public static class MyAdminDocument {

        public String id;
        public String admin_account_id;
        public String member_account_id;
        public String search_content;
        public String office;
        public String type;
        public String status;
        public Boolean is_lock;
        public Boolean is_delete;
        public String create_time;
        public String update_time;

        public MyAdminDocument(
                String id,
                String admin_account_id,
                String member_account_id,
                String search_content,
                String office,
                String type,
                String status,
                Boolean is_lock,
                Boolean is_delete,
                String create_time,
                String update_time
        ) {
            this.id = id;
            this.admin_account_id = admin_account_id;
            this.member_account_id = member_account_id;
            this.search_content = search_content;
            this.office = office;
            this.type = type;
            this.status = status;
            this.is_lock = is_lock;
            this.is_delete = is_delete;
            this.create_time = create_time;
            this.update_time = update_time;
        }
    }

    // ==========================================
    // VALIDATION
    // ==========================================

    private void validateDocument(MyAdminDocument document) {

        if (document == null) {
            throw new IllegalArgumentException(
                    "MyAdmin cannot be null"
            );
        }

        if (document.id == null || document.id.isBlank()) {
            throw new IllegalArgumentException(
                    "MyAdmin id cannot be null or empty"
            );
        }

        if (document.admin_account_id == null ||
                document.admin_account_id.isBlank()) {
            throw new IllegalArgumentException(
                    "admin_account_id cannot be null or empty"
            );
        }

        if (document.member_account_id == null ||
                document.member_account_id.isBlank()) {
            throw new IllegalArgumentException(
                    "member_account_id cannot be null or empty"
            );
        }

        if (document.search_content == null) {
            throw new IllegalArgumentException(
                    "search_content cannot be null"
            );
        }

        if (document.office == null || document.office.isBlank()) {
            throw new IllegalArgumentException(
                    "office cannot be null or empty"
            );
        }

        if (document.type == null || document.type.isBlank()) {
            throw new IllegalArgumentException(
                    "type cannot be null or empty"
            );
        }

        if (document.status == null || document.status.isBlank()) {
            throw new IllegalArgumentException(
                    "status cannot be null or empty"
            );
        }

        if (document.is_lock == null) {
            throw new IllegalArgumentException(
                    "is_lock cannot be null"
            );
        }

        if (document.is_delete == null) {
            throw new IllegalArgumentException(
                    "is_delete cannot be null"
            );
        }

        if (document.create_time == null ||
                document.create_time.isBlank()) {
            throw new IllegalArgumentException(
                    "create_time cannot be null or empty"
            );
        }

        if (document.update_time == null ||
                document.update_time.isBlank()) {
            throw new IllegalArgumentException(
                    "update_time cannot be null or empty"
            );
        }
    }

    // ==========================================
    // DOCUMENT MAPPING
    // ==========================================

    private Map<String, Object> toDocument(
            MyAdminDocument document
    ) {

        validateDocument(document);

        Map<String, Object> data = new HashMap<>();

        data.put("admin_account_id", document.admin_account_id);
        data.put("member_account_id", document.member_account_id);
        data.put("search_content", document.search_content);
        data.put("office", document.office);
        data.put("type", document.type);
        data.put("status", document.status);
        data.put("is_lock", document.is_lock);
        data.put("is_delete", document.is_delete);
        data.put("create_time", document.create_time);
        data.put("update_time", document.update_time);

        return data;
    }

    // ==========================================
    // CREATE
    // ==========================================

    public IndexResponse create(
            MyAdminDocument document
    ) throws Exception {

        validateDocument(document);

        return client.index(i -> i
                .index(INDEX)
                .id(document.id)
                .document(toDocument(document))
        );
    }

    // ==========================================
    // CREATE BATCH
    // ==========================================

    public BulkResponse createBatch(
            List<MyAdminDocument> documents
    ) throws Exception {

        if (documents == null || documents.isEmpty()) {
            throw new IllegalArgumentException(
                    "MyAdmin documents list cannot be empty"
            );
        }

        for (MyAdminDocument document : documents) {
            validateDocument(document);
        }

        return client.bulk(b -> {

            b.index(INDEX);

            for (MyAdminDocument document : documents) {

                b.operations(op -> op
                        .index(idx -> idx
                                .id(document.id)
                                .document(toDocument(document))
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
            String member_account_id,
            String search_content,
            String office,
            String type,
            String status,
            Boolean is_lock,
            Boolean is_delete,
            String create_time,
            String update_time
    ) throws Exception {

        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException(
                    "MyAdmin id cannot be null or empty"
            );
        }

        Map<String, Object> document = new HashMap<>();

        if (admin_account_id != null) {
            document.put("admin_account_id", admin_account_id);
        }

        if (member_account_id != null) {
            document.put("member_account_id", member_account_id);
        }

        if (search_content != null) {
            document.put("search_content", search_content);
        }

        if (office != null) {
            document.put("office", office);
        }

        if (type != null) {
            document.put("type", type);
        }

        if (status != null) {
            document.put("status", status);
        }

        if (is_lock != null) {
            document.put("is_lock", is_lock);
        }

        if (is_delete != null) {
            document.put("is_delete", is_delete);
        }

        if (create_time != null) {
            document.put("create_time", create_time);
        }

        if (update_time != null) {
            document.put("update_time", update_time);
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
                        .doc(Map.of(
                                "is_delete", true
                        )),
                Map.class
        );
    }

    // ==========================================
    // RESTORE
    // ==========================================

    public UpdateResponse<Map> undelete(
            String id
    ) throws Exception {

        return client.update(u -> u
                        .index(INDEX)
                        .id(id)
                        .doc(Map.of(
                                "is_delete", false
                        )),
                Map.class
        );
    }

    // ==========================================
    // LOCK
    // ==========================================

    public UpdateResponse<Map> lock(
            String id
    ) throws Exception {

        return client.update(u -> u
                        .index(INDEX)
                        .id(id)
                        .doc(Map.of(
                                "is_lock", true
                        )),
                Map.class
        );
    }

    // ==========================================
    // UNLOCK
    // ==========================================

    public UpdateResponse<Map> unlock(
            String id
    ) throws Exception {

        return client.update(u -> u
                        .index(INDEX)
                        .id(id)
                        .doc(Map.of(
                                "is_lock", false
                        )),
                Map.class
        );
    }
}

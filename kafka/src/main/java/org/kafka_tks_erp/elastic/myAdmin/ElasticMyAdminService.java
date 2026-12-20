package org.kafka_tks_erp.elastic.myAdmin;

import co.elastic.clients.elasticsearch.ElasticsearchClient;
import co.elastic.clients.elasticsearch.core.IndexResponse;
import co.elastic.clients.elasticsearch.core.UpdateResponse;
import co.elastic.clients.elasticsearch.core.BulkResponse;

import org.kafka_tks_erp.config.ElasticsearchConfig;
import org.kafka_tks_erp.config.EnvironmentConfig;

import org.kafka_tks_erp.dto.myAdmin.MyAdminDTO;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class ElasticMyAdminService {

    private static final String prefix =
            EnvironmentConfig.getEnv("PREFIX");

    private static final String INDEX =
            "my_admin" + prefix;

    private final ElasticsearchClient client;

    public ElasticMyAdminService() {
        this.client = ElasticsearchConfig.getClient();
    }

    // ==========================================
    // VALIDATION
    // ==========================================

    private void validateDocument(MyAdminDTO document) {

        if (document == null) {
            throw new IllegalArgumentException(
                    "MyAdmin cannot be null"
            );
        }

        if (document.id() == null) {
            throw new IllegalArgumentException(
                    "MyAdmin id cannot be null"
            );
        }

        if (document.admin_account_id() == null) {
            throw new IllegalArgumentException(
                    "admin_account_id cannot be null"
            );
        }

        if (document.member_account_id() == null) {
            throw new IllegalArgumentException(
                    "member_account_id cannot be null"
            );
        }

        if (document.title() == null) {
            throw new IllegalArgumentException(
                    "title cannot be null"
            );
        }

        if (document.content() == null) {
            throw new IllegalArgumentException(
                    "content cannot be null"
            );
        }

        if (document.office() == null ||
                document.office().isBlank()) {
            throw new IllegalArgumentException(
                    "office cannot be null or empty"
            );
        }

        if (document.type() == null) {
            throw new IllegalArgumentException(
                    "type cannot be null"
            );
        }

        if (document.status() == null) {
            throw new IllegalArgumentException(
                    "status cannot be null"
            );
        }

        if (document.is_lock() == null) {
            throw new IllegalArgumentException(
                    "is_lock cannot be null"
            );
        }

        if (document.is_delete() == null) {
            throw new IllegalArgumentException(
                    "is_delete cannot be null"
            );
        }

        if (document.create_time() == null) {
            throw new IllegalArgumentException(
                    "create_time cannot be null"
            );
        }

        if (document.update_time() == null) {
            throw new IllegalArgumentException(
                    "update_time cannot be null"
            );
        }
    }

    // ==========================================
    // CREATE
    // ==========================================

    public IndexResponse create(
            MyAdminDTO document
    ) throws Exception {

        validateDocument(document);

        return client.index(i -> i
                .index(INDEX)
                .id(document.id().toString())
                .document(document)
        );
    }

    // ==========================================
    // CREATE BATCH
    // ==========================================

    public BulkResponse createBatch(
            List<MyAdminDTO> documents
    ) throws Exception {

        if (documents == null || documents.isEmpty()) {
            throw new IllegalArgumentException(
                    "MyAdmin documents list cannot be empty"
            );
        }

        for (MyAdminDTO document : documents) {
            validateDocument(document);
        }

        return client.bulk(b -> {

            b.index(INDEX);

            for (MyAdminDTO document : documents) {

                b.operations(op -> op
                        .index(idx -> idx
                                .id(document.id().toString())
                                .document(document)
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
            MyAdminDTO document
    ) throws Exception {

        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException(
                    "MyAdmin id cannot be null or empty"
            );
        }

        if (document == null) {
            throw new IllegalArgumentException(
                    "MyAdmin cannot be null"
            );
        }

        Map<String, Object> data = new HashMap<>();

        if (document.title() != null) {
            data.put("title", document.title());
        }

        if (document.content() != null) {
            data.put("content", document.content());
        }

        if (document.admin_account_id() != null) {
            data.put(
                    "admin_account_id",
                    document.admin_account_id().toString()
            );
        }

        if (document.member_account_id() != null) {
            data.put(
                    "member_account_id",
                    document.member_account_id().toString()
            );
        }

        if (document.office() != null) {
            data.put("office", document.office());
        }

        if (document.type() != null) {
            data.put("type", document.type().name());
        }

        if (document.status() != null) {
            data.put("status", document.status().name());
        }

        if (document.is_lock() != null) {
            data.put("is_lock", document.is_lock());
        }

        if (document.is_delete() != null) {
            data.put("is_delete", document.is_delete());
        }

        if (document.create_time() != null) {
            data.put(
                    "create_time",
                    document.create_time().toString()
            );
        }

        if (document.update_time() != null) {
            data.put(
                    "update_time",
                    document.update_time().toString()
            );
        }

        if (data.isEmpty()) {
            throw new IllegalArgumentException(
                    "No fields to update"
            );
        }

        return client.update(u -> u
                        .index(INDEX)
                        .id(id)
                        .doc(data),
                Map.class
        );
    }

    // ==========================================
    // SOFT DELETE
    // ==========================================

    public UpdateResponse<Map> delete(
            String id
    ) throws Exception {

        validateId(id);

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

        validateId(id);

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

        validateId(id);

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

        validateId(id);

        return client.update(u -> u
                        .index(INDEX)
                        .id(id)
                        .doc(Map.of(
                                "is_lock", false
                        )),
                Map.class
        );
    }

    // ==========================================
    // VALIDATE ID
    // ==========================================

    private void validateId(String id) {

        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException(
                    "MyAdmin id cannot be null or empty"
            );
        }
    }
}

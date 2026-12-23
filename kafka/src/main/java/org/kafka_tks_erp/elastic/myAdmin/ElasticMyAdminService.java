package org.kafka_tks_erp.elastic.myAdmin;

import co.elastic.clients.elasticsearch.ElasticsearchClient;
import co.elastic.clients.elasticsearch.core.BulkResponse;
import co.elastic.clients.elasticsearch.core.IndexResponse;
import co.elastic.clients.elasticsearch.core.UpdateResponse;
//import co.elastic.clients.elasticsearch.core.SearchTemplateResponse;
//import co.elastic.clients.json.JsonData;

import org.kafka_tks_erp.config.ElasticsearchConfig;
import org.kafka_tks_erp.config.EnvironmentConfig;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class ElasticMyAdminService {

    private static final String prefix = EnvironmentConfig.getEnv("PREFIX");

    private static final String INDEX = "my_admin" + prefix;

//    private static final String SEARCH_TEMPLATE = "my_admin" + prefix + "_search";

    private static final ElasticsearchClient client =
            ElasticsearchConfig.getClient();


    // ========================= DOCUMENT =========================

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


        public Map<String, Object> toDocument() {

            Map<String, Object> document = new HashMap<>();

            document.put("admin_account_id", admin_account_id);
            document.put("member_account_id", member_account_id);

            document.put("search_content", search_content);

            document.put("office", office);
            document.put("type", type);
            document.put("status", status);

            document.put("is_lock", is_lock != null ? is_lock : false);
            document.put("is_delete", is_delete != null ? is_delete : false);

            document.put("create_time", create_time);
            document.put("update_time", update_time);

            return document;
        }
    }


    // ========================= CREATE =========================

    public static IndexResponse create(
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

        MyAdminDocument document = new MyAdminDocument(
                id,
                admin_account_id,
                member_account_id,
                search_content,
                office,
                type,
                status,
                is_lock,
                is_delete,
                create_time,
                update_time
        );

        return client.index(i -> i
                .index(INDEX)
                .id(id)
                .document(document.toDocument())
        );
    }


    // ========================= CREATE BATCH =========================

    public static BulkResponse createBatch(
            List<MyAdminDocument> documents
    ) throws Exception {

        List<co.elastic.clients.elasticsearch.core.bulk.BulkOperation> operations =
                new ArrayList<>();

        for (MyAdminDocument document : documents) {

            operations.add(
                    co.elastic.clients.elasticsearch.core.bulk.BulkOperation.of(op -> op
                            .index(idx -> idx
                                    .index(INDEX)
                                    .id(document.id)
                                    .document(document.toDocument())
                            )
                    )
            );
        }

        return client.bulk(b -> b
                .index(INDEX)
                .operations(operations)
        );
    }


    // ========================= UPDATE =========================

    public static UpdateResponse<Map> update(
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

        Map<String, Object> data = new HashMap<>();

        if (admin_account_id != null) {
            data.put("admin_account_id", admin_account_id);
        }

        if (member_account_id != null) {
            data.put("member_account_id", member_account_id);
        }

        if (search_content != null) {
            data.put("search_content", search_content);
        }

        if (office != null) {
            data.put("office", office);
        }

        if (type != null) {
            data.put("type", type);
        }

        if (status != null) {
            data.put("status", status);
        }

        if (is_lock != null) {
            data.put("is_lock", is_lock);
        }

        if (is_delete != null) {
            data.put("is_delete", is_delete);
        }

        if (create_time != null) {
            data.put("create_time", create_time);
        }

        if (update_time != null) {
            data.put("update_time", update_time);
        }

        if (data.isEmpty()) {
            return null;
        }

        return client.update(u -> u
                        .index(INDEX)
                        .id(id)
                        .doc(data),
                Map.class
        );
    }


    // ========================= DELETE =========================

    public static UpdateResponse<Map> delete(
            String id
    ) throws Exception {

        Map<String, Object> data = new HashMap<>();

        data.put("is_delete", true);

        return client.update(u -> u
                        .index(INDEX)
                        .id(id)
                        .doc(data),
                Map.class
        );
    }


    // ========================= RESTORE =========================

    public static UpdateResponse<Map> undelete(
            String id
    ) throws Exception {

        Map<String, Object> data = new HashMap<>();

        data.put("is_delete", false);

        return client.update(u -> u
                        .index(INDEX)
                        .id(id)
                        .doc(data),
                Map.class
        );
    }


    // ========================= LOCK =========================

    public static UpdateResponse<Map> lock(
            String id
    ) throws Exception {

        Map<String, Object> data = new HashMap<>();

        data.put("is_lock", true);

        return client.update(u -> u
                        .index(INDEX)
                        .id(id)
                        .doc(data),
                Map.class
        );
    }


    // ========================= UNLOCK =========================

    public static UpdateResponse<Map> unlock(
            String id
    ) throws Exception {

        Map<String, Object> data = new HashMap<>();

        data.put("is_lock", false);

        return client.update(u -> u
                        .index(INDEX)
                        .id(id)
                        .doc(data),
                Map.class
        );
    }


    // ========================= SEARCH =========================

//    public static SearchTemplateResponse<Map> search(
//            int from,
//            int size,
//            Boolean is_delete,
//            String admin_account_id,
//            String member_account_id,
//            Boolean is_lock_enabled,
//            Boolean is_lock,
//            String type,
//            String office,
//            String status,
//            String search_content
//    ) throws Exception {
//
//        if (is_delete == null) {
//            throw new IllegalArgumentException(
//                    "is_delete không được null"
//            );
//        }
//
//        if (from < 0) {
//            throw new IllegalArgumentException(
//                    "from không được nhỏ hơn 0"
//            );
//        }
//
//        if (size <= 0 || size > 100) {
//            throw new IllegalArgumentException(
//                    "size phải nằm trong khoảng 1 đến 100"
//            );
//        }
//
//        Map<String, JsonData> params = new HashMap<>();
//
//        params.put("from", JsonData.of(from));
//        params.put("size", JsonData.of(size));
//
//        params.put("is_delete", JsonData.of(is_delete));
//
//        if (admin_account_id != null && !admin_account_id.isBlank()) {
//            params.put("admin_account_id", JsonData.of(admin_account_id));
//        }
//
//        if (member_account_id != null && !member_account_id.isBlank()) {
//            params.put("member_account_id", JsonData.of(member_account_id));
//        }
//
//        params.put(
//                "is_lock_enabled",
//                JsonData.of(Boolean.TRUE.equals(is_lock_enabled))
//        );
//
//        if (Boolean.TRUE.equals(is_lock_enabled)) {
//            params.put(
//                    "is_lock",
//                    JsonData.of(is_lock != null ? is_lock : false)
//            );
//        }
//
//        if (type != null && !type.isBlank()) {
//            params.put("type", JsonData.of(type));
//        }
//
//        if (office != null && !office.isBlank()) {
//            params.put("office", JsonData.of(office));
//        }
//
//        if (status != null && !status.isBlank()) {
//            params.put("status", JsonData.of(status));
//        }
//
//        if (search_content != null && !search_content.isBlank()) {
//            params.put("search_content", JsonData.of(search_content));
//        }
//
//        return client.searchTemplate(s -> s
//                        .index(INDEX)
//                        .id(SEARCH_TEMPLATE)
//                        .params(params),
//                Map.class
//        );
//    }
}

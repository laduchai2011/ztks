package org.kafka_tks_erp.dto.myAdmin;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum MyAdminType {

    WORKER("worker"),
    FREELANCER("freelancer");

    private final String value;

    MyAdminType(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static MyAdminType fromValue(String value) {

        for (MyAdminType type : values()) {

            if (type.value.equals(value)) {
                return type;
            }
        }

        throw new IllegalArgumentException(
                "Invalid my_admin type: " + value
        );
    }
}
package org.kafka_tks_erp.dto.myAdmin;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum MyAdminStatus {

    INVITED("invited"),
    CANCEL_INVITED("cancel_invited"),
    JOINED("joined"),
    REFUSED("refused"),
    REQUIRED_LEAVE("required_leave"),
    REQUIRED_RESIGNATION("required_resignation"),
    LEAVED("leaved");

    private final String value;

    MyAdminStatus(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static MyAdminStatus fromValue(String value) {

        for (MyAdminStatus status : values()) {

            if (status.value.equals(value)) {
                return status;
            }
        }

        throw new IllegalArgumentException(
                "Invalid my_admin status: " + value
        );
    }
}
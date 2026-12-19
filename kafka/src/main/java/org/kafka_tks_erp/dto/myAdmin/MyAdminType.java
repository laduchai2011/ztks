package org.kafka_tks_erp.dto.myAdmin;

public enum MyAdminType {
    WORKER("worker"),
    FREELANCER("freelancer");

    private final String value;

    MyAdminType(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }

    public static MyAdminType fromValue(String value) {
        for (MyAdminType type : values()) {
            if (type.value.equals(value)) {
                return type;
            }
        }
        throw new IllegalArgumentException("Invalid my_admin type: " + value);
    }
}
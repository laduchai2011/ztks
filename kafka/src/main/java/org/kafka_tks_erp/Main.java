
package org.kafka_tks_erp;

import org.kafka_tks_erp.config.PostgresqlConfig;
import org.kafka_tks_erp.services.outbox.OutboxApplication;

// Product
import org.kafka_tks_erp.services.product.ProductBatchService;
import org.kafka_tks_erp.services.product.ProductCodeBatchService;
import org.kafka_tks_erp.services.product.ProductConsumer;

// Shop
import org.kafka_tks_erp.services.shop.DeleteStoreOfDeletedDepot;
import org.kafka_tks_erp.services.shop.ShopConsumer;
import org.kafka_tks_erp.services.shop.DeleteDepotOfDeletedShop;
import org.kafka_tks_erp.services.shop.DeleteTeamShopOfDeletedFk;
import org.kafka_tks_erp.services.shop.DeleteTeamShopDepotOfDeletedFk;
import org.kafka_tks_erp.services.shop.DeleteTeamShopDepotStoreOfDeletedFk;

// Order V1 - Inventory
import org.kafka_tks_erp.services.orderV1.inventory.InventoryReservationConsumer;

// Order V1 - Elasticsearch
import org.kafka_tks_erp.services.orderV1.OrderV1FromPgToElastic.OrderV1ConsumerPgToElasTic;

// Order V1 - Statistics
import org.kafka_tks_erp.services.orderV1.statistics.OrderV1StatisticsConsumer;

// MyAdmin - Elasticsearch
import org.kafka_tks_erp.services.myAdmin.MyAdminConsumer;

// MyAdmin - Statistics
import org.kafka_tks_erp.services.myAdmin.statistics.MyAdminStatistics;

public class Main {

    public static void main(String[] args) {

        // =====================================
        // INITIALIZE POSTGRESQL
        // =====================================

        PostgresqlConfig.init();

        // =====================================
        // INITIALIZE SERVICES
        // =====================================

        OutboxApplication outbox = new OutboxApplication();

        // Product
        ProductConsumer productConsumer = new ProductConsumer();

        ProductBatchService productBatchService =
                new ProductBatchService();

        ProductCodeBatchService productCodeBatchService =
                new ProductCodeBatchService();

        // Shop
        ShopConsumer shopConsumer = new ShopConsumer();

        // Order V1
        InventoryReservationConsumer inventoryReservationConsumer =
                new InventoryReservationConsumer();

        OrderV1ConsumerPgToElasTic orderV1ConsumerPgToElasTic =
                new OrderV1ConsumerPgToElasTic();

        OrderV1StatisticsConsumer orderV1StatisticsConsumer =
                new OrderV1StatisticsConsumer();

        // MyAdmin
        MyAdminConsumer myAdminConsumer = new MyAdminConsumer();

        MyAdminStatistics myAdminStatistics =
                new MyAdminStatistics();

        // Cleanup
        DeleteDepotOfDeletedShop deleteDepotOfDeletedShop =
                new DeleteDepotOfDeletedShop();

        DeleteStoreOfDeletedDepot deleteStoreOfDeletedDepot =
                new DeleteStoreOfDeletedDepot();

        DeleteTeamShopOfDeletedFk deleteTeamShopOfDeletedFk =
                new DeleteTeamShopOfDeletedFk();

        DeleteTeamShopDepotOfDeletedFk deleteTeamShopDepotOfDeletedFk =
                new DeleteTeamShopDepotOfDeletedFk();

        DeleteTeamShopDepotStoreOfDeletedFk deleteTeamShopDepotStoreOfDeletedFk =
                new DeleteTeamShopDepotStoreOfDeletedFk();

        // =====================================
        // CREATE THREADS
        // =====================================

        // Product
        Thread productThread = new Thread(
                productConsumer,
                "product-consumer"
        );

        Thread productBatchThread = new Thread(
                () -> {
                    try {
                        System.out.println("Starting product batch sync...");

                        long startTime = System.currentTimeMillis();

                        productBatchService.syncAll(500);

                        long endTime = System.currentTimeMillis();

                        System.out.println(
                                "Product batch sync completed in "
                                        + (endTime - startTime) + " ms"
                        );

                    } catch (Exception e) {
                        System.err.println("Product batch sync failed:");
                        e.printStackTrace();
                    }
                },
                "product-batch-sync"
        );

        Thread productCodeBatchThread = new Thread(
                () -> {
                    try {
                        System.out.println("Starting productCode batch sync...");

                        long startTime = System.currentTimeMillis();

                        productCodeBatchService.syncAll(500);

                        long endTime = System.currentTimeMillis();

                        System.out.println(
                                "ProductCode batch sync completed in "
                                        + (endTime - startTime) + " ms"
                        );

                    } catch (Exception e) {
                        System.err.println("ProductCode batch sync failed:");
                        e.printStackTrace();
                    }
                },
                "product-code-batch-sync"
        );

        // Shop
        Thread shopThread = new Thread(
                shopConsumer,
                "shop-consumer"
        );

        // Order V1 - Inventory
        Thread inventoryReservationThread = new Thread(
                inventoryReservationConsumer,
                "order-v1-inventory-reservation-consumer"
        );

        // Order V1 - Elasticsearch
        Thread orderV1ConsumerPgToElasTicThread = new Thread(
                orderV1ConsumerPgToElasTic,
                "order-v1-pg-to-elastic-consumer"
        );

        // Order V1 - Statistics
        Thread orderV1StatisticsThread = new Thread(
                orderV1StatisticsConsumer,
                "order-v1-statistics-consumer"
        );

        // MyAdmin - Elasticsearch
        Thread myAdminThread = new Thread(
                myAdminConsumer,
                "my-admin-elastic-consumer"
        );

        // MyAdmin - Statistics
        Thread myAdminStatisticsThread = new Thread(
                myAdminStatistics,
                "my-admin-statistics"
        );

        // Cleanup
        Thread deleteDepotOfDeletedShopThread = new Thread(
                deleteDepotOfDeletedShop::execute,
                "delete-depot-of-deleted-shop"
        );

        Thread deleteStoreOfDeletedDepotThread = new Thread(
                deleteStoreOfDeletedDepot::execute,
                "delete-store-of-deleted-depot"
        );

        Thread deleteTeamShopOfDeletedFkThread = new Thread(
                deleteTeamShopOfDeletedFk,
                "delete-team-shop-of-deleted-fk"
        );

        Thread deleteTeamShopDepotOfDeletedFkThread = new Thread(
                deleteTeamShopDepotOfDeletedFk,
                "delete-team-shop-depot-of-deleted-fk"
        );

        Thread deleteTeamShopDepotStoreOfDeletedFkThread = new Thread(
                deleteTeamShopDepotStoreOfDeletedFk,
                "delete-team-shop-depot-store-of-deleted-fk"
        );

        // =====================================
        // START APPLICATION
        // =====================================

        try {

            System.out.println("Starting application...");

            outbox.start();

            // Product
            productThread.start();
            productBatchThread.start();
            productCodeBatchThread.start();

            // Shop
            shopThread.start();

            // Order V1
            inventoryReservationThread.start();
            orderV1ConsumerPgToElasTicThread.start();
            orderV1StatisticsThread.start();

            // MyAdmin
            myAdminThread.start();
            myAdminStatisticsThread.start();

            // Cleanup
            deleteDepotOfDeletedShopThread.start();
            deleteStoreOfDeletedDepotThread.start();
            deleteTeamShopOfDeletedFkThread.start();
            deleteTeamShopDepotOfDeletedFkThread.start();
            deleteTeamShopDepotStoreOfDeletedFkThread.start();

            System.out.println("Application started successfully.");

        } catch (Exception e) {

            System.err.println("Failed to start application:");
            e.printStackTrace();

            // Stop Outbox
            outbox.stop();

            // Stop Product
            productThread.interrupt();
            productBatchThread.interrupt();
            productCodeBatchThread.interrupt();

            // Stop Shop
            shopThread.interrupt();

            // Stop Order V1
            inventoryReservationThread.interrupt();
            orderV1ConsumerPgToElasTicThread.interrupt();
            orderV1StatisticsThread.interrupt();

            // Stop MyAdmin
            myAdminThread.interrupt();
            myAdminStatisticsThread.interrupt();

            // Stop Cleanup
            deleteDepotOfDeletedShopThread.interrupt();
            deleteStoreOfDeletedDepotThread.interrupt();
            deleteTeamShopOfDeletedFkThread.interrupt();
            deleteTeamShopDepotOfDeletedFkThread.interrupt();
            deleteTeamShopDepotStoreOfDeletedFkThread.interrupt();

            PostgresqlConfig.close();

            throw e;
        }

        // =====================================
        // SHUTDOWN HOOK
        // =====================================

        Runtime.getRuntime().addShutdownHook(
                new Thread(() -> {

                    System.out.println("Shutting down application...");

                    // Stop Outbox
                    outbox.stop();

                    // Interrupt Product
                    productThread.interrupt();
                    productBatchThread.interrupt();
                    productCodeBatchThread.interrupt();

                    // Interrupt Shop
                    shopThread.interrupt();

                    // Interrupt Order V1
                    inventoryReservationThread.interrupt();
                    orderV1ConsumerPgToElasTicThread.interrupt();
                    orderV1StatisticsThread.interrupt();

                    // Interrupt MyAdmin
                    myAdminThread.interrupt();
                    myAdminStatisticsThread.interrupt();

                    // Interrupt Cleanup
                    deleteDepotOfDeletedShopThread.interrupt();
                    deleteStoreOfDeletedDepotThread.interrupt();
                    deleteTeamShopOfDeletedFkThread.interrupt();
                    deleteTeamShopDepotOfDeletedFkThread.interrupt();
                    deleteTeamShopDepotStoreOfDeletedFkThread.interrupt();

                    // =====================================
                    // WAIT FOR THREADS
                    // =====================================

                    try {

                        // Product
                        productThread.join(5000);
                        productBatchThread.join(5000);
                        productCodeBatchThread.join(5000);

                        // Shop
                        shopThread.join(5000);

                        // Order V1
                        inventoryReservationThread.join(5000);
                        orderV1ConsumerPgToElasTicThread.join(5000);
                        orderV1StatisticsThread.join(5000);

                        // MyAdmin
                        myAdminThread.join(5000);
                        myAdminStatisticsThread.join(5000);

                        // Cleanup
                        deleteDepotOfDeletedShopThread.join(5000);
                        deleteStoreOfDeletedDepotThread.join(5000);
                        deleteTeamShopOfDeletedFkThread.join(5000);
                        deleteTeamShopDepotOfDeletedFkThread.join(5000);
                        deleteTeamShopDepotStoreOfDeletedFkThread.join(5000);

                    } catch (InterruptedException e) {

                        Thread.currentThread().interrupt();

                    } finally {

                        PostgresqlConfig.close();

                        System.out.println("Application stopped.");
                    }

                }, "application-shutdown")
        );
    }
}

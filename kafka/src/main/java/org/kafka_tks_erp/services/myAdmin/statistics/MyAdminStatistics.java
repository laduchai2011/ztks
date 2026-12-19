package org.kafka_tks_erp.services.myAdmin.statistics;

public class MyAdminStatistics implements Runnable {

    private static final long IDLE_SLEEP_MS = 1000;
    private static final long ERROR_SLEEP_MS = 5000;

    private final MyAdminStatisticsRepository repository =
            new MyAdminStatisticsRepository();

    private Thread thread;

    public void start() {
        if (thread != null && thread.isAlive()) {
            return;
        }

        thread = new Thread(this, "my-admin-statistics");
        thread.start();
    }

    public void stop() {
        if (thread != null) {
            thread.interrupt();
        }
    }

    @Override
    public void run() {

        while (!Thread.currentThread().isInterrupted()) {

            try {

                int processed = repository.processBatch();

                if (processed == 0) {
                    Thread.sleep(IDLE_SLEEP_MS);
                } else {
                    System.out.println(
                            "[MyAdminStatistics] Processed: " + processed
                    );
                }

            } catch (InterruptedException e) {

                Thread.currentThread().interrupt();

            } catch (Exception e) {

                System.err.println(
                        "[MyAdminStatistics] Processing failed: "
                                + e.getMessage()
                );

                e.printStackTrace();

                try {
                    Thread.sleep(ERROR_SLEEP_MS);
                } catch (InterruptedException interruptedException) {
                    Thread.currentThread().interrupt();
                }
            }
        }
    }
}
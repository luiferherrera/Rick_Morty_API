import cron from 'node-cron';
import characterService from './character.js';

class CronService {
  private syncTask: cron.ScheduledTask | null = null;

  /**
   * Initialize and start the cron job for character synchronization
   */
  startSyncJob(): void {
  
    const cronSchedule = process.env.SYNC_CRON_SCHEDULE || '0 */12 * * *';

    // Validate cron expression
    if (!cron.validate(cronSchedule)) {
      console.error(`Invalid cron schedule: ${cronSchedule}`);
      return;
    }

    console.log(`Scheduling character sync job with pattern: ${cronSchedule}`);

    // Create and start the scheduled task
    this.syncTask = cron.schedule(
      cronSchedule,
      async () => {
        console.log('\n' + '='.repeat(80));
        console.log('Character Synchronization Started');
        console.log(`Date: ${new Date().toISOString()}`);

        try {
          await characterService.syncCharacters();
          console.log('Cron job finished.')
          console.log('='.repeat(80) + '\n');
        } catch (error) {
          console.error('Cron job error:', error);
          console.log('='.repeat(80) + '\n');
        }
      }
    );
  }

  /**
   * Manually trigger
   */
  async triggerSyncNow(): Promise<void> {
    console.log('Manual sync');
    await characterService.syncCharacters();
  }
}

export default new CronService();
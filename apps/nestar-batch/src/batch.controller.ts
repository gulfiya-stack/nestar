import { Controller, Get, Logger } from '@nestjs/common';
import { BatchService } from './batch.service';
import { Cron, Interval, Timeout } from '@nestjs/schedule';
import { BATCH_ROLLBACK, BATCH_TOP_AGENTS, BATCH_TOP_PROPERTIES } from './lib/config';

@Controller()
export class BatchController {
  private logger: Logger = new Logger('BatchController');
  constructor(private readonly batchService: BatchService) { }

  // @Interval(5000)
  // handleInterval() {
  //   this.logger.log('Interval Test');
  // }

  @Timeout(2000)
  handleTimout() {
    this.logger.debug('Timeout Executed');
  }

  // @Cron('00 00 00 * * 0', { name: 'CRON_TEST' })
  // public cronTest() {
  //   this.logger['context'] = 'CRON_TEST'; //.context -> ishlaydi, Typescript xato, Logger ning private propertysi
  //   this.logger.debug('CRON TEST EXECUTED');
  // };

  @Cron('00 00 01 * * *', { name: BATCH_ROLLBACK })
  public async batchRollback() {
    try {
      this.logger['context'] = BATCH_ROLLBACK;
      this.logger.debug('BATCH ROLLBACK EXECUTED');
      await this.batchService.batchRollback();
    }
    catch (err) {
      this.logger.error(err);
    }
  };

  @Cron('20 00 01 * * *', { name: BATCH_TOP_PROPERTIES })
  public async batchTopProperties() {
    try {
      this.logger['context'] = BATCH_TOP_PROPERTIES;
      this.logger.debug('BATCH_TOP_PROPERTIES EXECUTED');
      await this.batchService.batchTopProperties();
    }
    catch (err) {
      this.logger.error(err);
    }
  };

  @Cron('40 00 01 * * *', { name: BATCH_TOP_AGENTS })
  public async batchTopAgents() {
    try {
      this.logger['context'] = BATCH_TOP_AGENTS;
      this.logger.debug('BATCH_TOP_AGENTS EXECUTED');
      await this.batchService.batchTopAgents();
    }
    catch (err) {
      this.logger.error(err);
    }
  };



  @Get()
  getHello(): string {
    return this.batchService.getHello();
  }
}

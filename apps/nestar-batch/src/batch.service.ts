import { Injectable } from '@nestjs/common';

@Injectable()
export class BatchService {

  public async batchRollback() {
    console.log("batchRollback");
  };

  public async batchTopProperties() {
    console.log("batchTopProperties");
  };

  public async batchTopAgents() {
    console.log("batchTopAgents");
  };


  getHello(): string {
    return 'Welcome to Nestar Batch Server!';
  }
}

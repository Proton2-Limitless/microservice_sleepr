import { Controller, UsePipes, ValidationPipe } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import {  MessagePattern, Payload } from '@nestjs/microservices';
import { PaymentsCreateChargeDto } from './dto/payments-create-charge.dto';

@Controller()
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @MessagePattern('create_charge')
  @UsePipes(new ValidationPipe())
  async createCharge(
    @Payload() data: PaymentsCreateChargeDto,
    // @Ctx() cotext: RmqContext
  ) {
    
    // const channel = cotext.getChannelRef(); // Get the channel reference
    // const originalMsg = cotext.getMessage(); // Get the original message

    // channel.ack(originalMsg); // Acknowledge the message for manual acknowledgment mode incase of success or failure
    return this.paymentsService.createCharge(data);
  }
}

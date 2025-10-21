import {
  Inject,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { CreateReservationDto } from './reservations/dto/create-reservation.dto';
import { UpdateReservationDto } from './reservations/dto/update-reservation.dto';
import { ReservationRepository } from './reservations.repository';
import { PAYMENT_SERVICE } from '@app/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, timeout, catchError, throwError } from 'rxjs';
import { Reservation } from './reservations/entities/reservation.entity';
import { User } from '@app/common';

@Injectable()
export class ReservationsService {
  private readonly logger = new Logger(ReservationsService.name);
  constructor(
    private readonly reservationRepository: ReservationRepository,
    @Inject(PAYMENT_SERVICE) private readonly paymentService: ClientProxy,
  ) {}
  async create(
    createReservationDto: CreateReservationDto,
    { email, id: userId }: User,
  ) {
    const paymentResponse = await firstValueFrom(
      this.paymentService
        .send('create_charge', { ...createReservationDto.charge, email })
        .pipe(
          timeout(10000), // optional: 10s timeout
          catchError((err) => {
            this.logger.error('Payment service error:', err);
            return throwError(
              () =>
                new InternalServerErrorException('Payment service unavailable'),
            );
          }),
        ),
    );
    // console.log(paymentResponse);

    if (!paymentResponse || paymentResponse.status !== 'succeeded') {
      throw new InternalServerErrorException('Payment failed or not confirmed');
    }

    // const reservation = await this.reservationRepository.create({
    //   ...createReservationDto,
    //   timestamp: new Date(),
    //   userId,
    //   invoiceId: paymentResponse.id,
    //   // paymentStatus: paymentResponse.status,
    // });

    const reservation = new Reservation({
      ...createReservationDto,
      timestamp: new Date(),
      userId,
      invoiceId: paymentResponse.id,
      // paymentStatus: paymentResponse.status,
    });

    this.logger.log(
      `Reservation created for user ${userId} - PaymentIntent: ${paymentResponse.id}`,
    );
    return this.reservationRepository.create(reservation);
  }

  async findAll() {
    return this.reservationRepository.find({});
  }

  async findOne(id: number) {
    return this.reservationRepository.findOne({ id });
  }

  async update(id: number, updateReservationDto: UpdateReservationDto) {
    return this.reservationRepository.findOneAndUpdate(
      { id },
      // { $set: updateReservationDto },
      updateReservationDto,
    );
  }

  async remove(id: number) {
    return this.reservationRepository.findOneAndDelete({ id });
  }
}

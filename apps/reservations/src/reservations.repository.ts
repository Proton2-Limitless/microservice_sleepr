// import { AbstractRepository } from '@app/common';
// import { Injectable, Logger } from '@nestjs/common';
// import { ReservationDocument } from './reservations/models/reservation.schema';
// import { InjectModel } from '@nestjs/mongoose';
// import { Model } from 'mongoose';

// @Injectable()
// export class ReservationRepository extends AbstractRepository<ReservationDocument> {
//   protected readonly logger = new Logger(ReservationRepository.name);

//   constructor(
//     @InjectModel(ReservationDocument.name)
//     reservationModel: Model<ReservationDocument>,
//   ) {
//     super(reservationModel);
//   }
// }
import { AbstractRepository } from '@app/common';
import { Injectable, Logger } from '@nestjs/common';
import { Reservation } from './reservations/entities/reservation.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';

@Injectable()
export class ReservationRepository extends AbstractRepository<Reservation> {
  protected readonly logger = new Logger(ReservationRepository.name);

  constructor(
    @InjectRepository(Reservation)
    reservationRepository: Repository<Reservation>,
    entityManager: EntityManager,
  ) {
    super(reservationRepository, entityManager);
  }
}

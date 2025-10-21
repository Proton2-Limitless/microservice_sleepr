import { PrimaryGeneratedColumn } from 'typeorm';

// @Entity()
export abstract class AbstractEntity<T> {
  @PrimaryGeneratedColumn()
  id: number;

  constructor(entity: Partial<T>) {
    Object.assign(this, entity);
  }
}

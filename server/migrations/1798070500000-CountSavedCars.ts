import { MigrationInterface, QueryRunner } from 'typeorm';

/** `favoriteCount` was never updated when someone saved a car. Fill in the real numbers. */
export class CountSavedCars1798070500000 implements MigrationInterface {
  name = 'CountSavedCars1798070500000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `UPDATE "cars" SET "favoriteCount" = (SELECT COUNT(*) FROM "saved_cars" WHERE "carId" = "cars"."id")`,
    );
  }

  public async down(): Promise<void> {
    // Nothing to undo: the column held no real data before.
  }
}

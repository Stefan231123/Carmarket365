import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Marketing e-mails must be opt-in, but the column defaulted to true, so every
 * account was recorded as opted in without being asked. Switch the default and
 * clear the flag: a stored `true` cannot be told apart from the old default.
 */
export class MarketingEmailsOptIn1798070400000 implements MigrationInterface {
  name = 'MarketingEmailsOptIn1798070400000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "users" ALTER COLUMN "marketingEmailsEnabled" SET DEFAULT false`);
    await queryRunner.query(`UPDATE "users" SET "marketingEmailsEnabled" = false WHERE "marketingEmailsEnabled" = true`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // The previous values were never consent, so only the default is restored.
    await queryRunner.query(`ALTER TABLE "users" ALTER COLUMN "marketingEmailsEnabled" SET DEFAULT true`);
  }
}

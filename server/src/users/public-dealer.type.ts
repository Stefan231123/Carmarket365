import { ObjectType, Field, ID } from '@nestjs/graphql';
import { DealerStatus } from './user.entity';

/** The public shape of a dealer. Add business-facing fields only. */
@ObjectType({ description: 'Public-safe profile of an approved dealer, listed in the dealer directory' })
export class PublicDealer {
  @Field(() => ID)
  id: string;

  @Field({ nullable: true })
  firstName?: string;

  @Field({ nullable: true })
  lastName?: string;

  @Field({ nullable: true })
  dealerName?: string;

  @Field(() => DealerStatus, { nullable: true })
  dealerStatus?: DealerStatus;

  @Field({ nullable: true })
  dealerLogoUrl?: string;

  @Field({ nullable: true })
  dealerDescription?: string;

  @Field({ nullable: true })
  dealerAddress?: string;

  @Field({ nullable: true })
  dealerCity?: string;

  @Field({ nullable: true })
  dealerRegion?: string;

  @Field({ nullable: true })
  dealerPostalCode?: string;

  @Field({ nullable: true })
  dealerCountry?: string;

  @Field({ nullable: true })
  dealerPhoneNumber?: string;

  @Field({ nullable: true })
  dealerWebsite?: string;

  @Field(() => [String])
  dealerWorkingHours: string[];

  @Field(() => [String])
  dealerServices: string[];

  @Field()
  createdAt: Date;
}

import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class GetAndCountInput {
  @Field(() => Number, { nullable: true, defaultValue: 5 })
  take?: number;

  @Field(() => Number, { nullable: true, defaultValue: 0 })
  skip?: number;
}

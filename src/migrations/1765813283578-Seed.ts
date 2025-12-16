import { MigrationInterface, QueryRunner } from "typeorm";
import { Pizza, PizzaFlavor } from "../pizzas/entities/pizza.entity";


export class Seed1765813283578 implements MigrationInterface {

    public async up(run : QueryRunner): Promise<void> {
        await run.manager.save(run.manager.create(Pizza, {
            name: 'Reine',
            flavor: PizzaFlavor.MARGHERITA,
            price: 13
        }));
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        //nothing
    }

}

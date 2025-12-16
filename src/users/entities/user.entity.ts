import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  hash: string; // Stockera le mot de passe crypté

  @Column({ default: 'user' }) // Par défaut, un utilisateur est simple 'user'
  role: string;
}
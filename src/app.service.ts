import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
  let a = 4;
  let b = 4;
  let c = this.add(a, b);
  
    return `Hello World! La somme de ${a} et ${b} est ${c}.`;
  }

  add(a: number, b: number): number {
    return a + b;
  }
}

import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
    public getProductName(): string {
        return "Notebook";
    };

    public getProductPrice(): number {
        return 15.99;
    };

    public getProductStock(): number {
        return 120;
    };

    public getProductColors(): string[] {
        return ["Black", "Gold", "White"];
    };
}




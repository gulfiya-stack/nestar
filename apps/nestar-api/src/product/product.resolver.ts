import { Float, Int, Query, Resolver } from '@nestjs/graphql';
import { ProductService } from './product.service';

@Resolver()
export class ProductResolver {
    constructor(private readonly productService: ProductService) {

    }
    @Query(() => String)
    public getProductName(): string {
        return this.productService.getProductName();
    }

    @Query(() => Float)
    public getProductPrice(): number {
        return this.productService.getProductPrice();
    }

    @Query(() => Int)
    public getProductStock(): number {
        return this.productService.getProductStock();
    }

    @Query(() => [String])
    public getProductColors(): string[] {
        return this.productService.getProductColors();
    }
}

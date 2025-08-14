import { Product } from "@/model/Product";
import api from "./api";

export class ProductsService {
    private static apiUrl = `/products`;

    static async list(): Promise<Product[]> {
        const url = `${this.apiUrl}`;
        console.log(url);

        const res = await api(url, {
            params: {}    
        });
        return res.data;
    }

    static async getProductById(id:string): Promise<Product> {
        const url = `${this.apiUrl}/${id}`;
        console.log(url);

        const res = await api(url, {});
        return res.data;
    }

}

import { ProductCollection } from "@/model/ProductCollection";
import api from "./api";

export class ProductsCollectionsService {
    private static apiUrl = `/products/collections`;

    static async add(p:ProductCollection){
        const url = `${this.apiUrl}`;
        console.log(url);
        await api.post(url, p);
    }


}

import { ProductItem } from 'app/api/models/product.interface';
import { SupportType } from './rack-support-type';
export interface Support {
  id: number;
  type: SupportType;
  descripcion: string;
  agujeros: number;
  productlist: ProductItem[];
}

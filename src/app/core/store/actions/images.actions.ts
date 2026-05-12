import { createAction, props } from '@ngrx/store';
import { ProductImgCache } from '../../../api/models';

export const setImage = createAction('[UI Images] setImages', props<{ image: ProductImgCache }>());
export const unsetImages = createAction('[UI Images] unsetImages');

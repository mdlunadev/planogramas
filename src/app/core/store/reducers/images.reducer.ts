import { Action, createReducer, on } from '@ngrx/store';
import { ProductImgCache } from '../../../api/models';
import { setImage, unsetImages } from '../actions/images.actions';

export interface ImagenesState {
  images: ProductImgCache[];
}

export const initialState: ImagenesState = {
  images: []
};

const ngrxImagesReducer = createReducer(
  initialState,
  on(setImage, (state, { image }) => ({ ...state, images: [...state.images, image] })),
  on(unsetImages, (state) => ({ ...state, images: [] }))
);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function imagesReducer(state: any, action: Action) {
  return ngrxImagesReducer(state, action);
}

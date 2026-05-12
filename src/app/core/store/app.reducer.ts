import { ActionReducerMap } from '@ngrx/store';
import * as images from './reducers/images.reducer';

export interface AppState {
  productImages: images.ImagenesState;
}

export const appReducers: ActionReducerMap<AppState> = {
  productImages: images.imagesReducer
};

import { category } from './category';
import { product } from './product';
import { objectTypes } from './objects';
import { pageText } from './pageText';
import { singletonTypes } from './singletons';

export const schemaTypes = [...objectTypes, ...singletonTypes, pageText, category, product];

import { model } from './model';
import { objectTypes } from './objects';
import { pageText } from './pageText';
import { singletonTypes } from './singletons';

export const schemaTypes = [...objectTypes, ...singletonTypes, pageText, model];

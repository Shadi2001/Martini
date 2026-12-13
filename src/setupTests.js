import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'util';

// React Router uses these APIs, which CRA's older jsdom does not provide.
global.TextDecoder ??= TextDecoder;
global.TextEncoder ??= TextEncoder;

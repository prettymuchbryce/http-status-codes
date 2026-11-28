import legacyCodes from './legacy';

import {
  getStatusCode,
  getStatusText,
} from './utils-functions';

export {
  getStatusCode,
  getReasonPhrase,
  getStatusText,
} from './utils-functions';

export {
  StatusCodes,
  StatusCode,
} from './status-codes';

export {
  ReasonPhrases,
} from './reason-phrases';

export * from './legacy';

export default {
  ...legacyCodes,
  getStatusCode,
  getStatusText,
};

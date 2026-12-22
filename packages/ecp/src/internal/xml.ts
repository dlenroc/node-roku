import { XMLParser, type X2jOptions } from 'fast-xml-parser';

// Values that must not be converted to numbers or booleans, even if they look
// like ones, e.g. app "2048", version "1.10", serial number "12E45678".
const stringTags = new Set([
  'app',
  'app-dev-id',
  'app-title',
  'app-version',
  'build-number',
  'channel-title',
  'channel-version',
  'default-device-name',
  'dev-id',
  'device-id',
  'friendly-device-name',
  'friendly-model-name',
  'key',
  'keyed-developer-id',
  'lightning-base-build-number',
  'model-name',
  'model-number',
  'name',
  'network-name',
  'plugin-title',
  'screensaver',
  'serial-number',
  'software-version',
  'theme',
  'thread-id',
  'ui-build-number',
  'ui-software-version',
  'user-device-location',
  'user-device-name',
  'value',
]);
const stringAttributes = new Set(['name', 'version']);

// `null` keeps the original value
const globalOptions: X2jOptions = {
  attributeNamePrefix: '',
  ignoreAttributes: false,
  ignoreDeclaration: true,
  parseAttributeValue: true,
  tagValueProcessor: (name, value) => (stringTags.has(name) ? null : value),
  attributeValueProcessor: (name, value) =>
    stringAttributes.has(name) ? (null as unknown as string) : value,
};

export default function parse(
  xml: string,
  options?: X2jOptions & { array?: boolean }
): any {
  let parsedXML = new XMLParser({ ...globalOptions, ...options }).parse(xml);

  // Hide top level node
  parsedXML = Object.values(parsedXML)[0];

  // Convert element to array
  if (options?.array) {
    parsedXML = Object.values(parsedXML)[0];

    if (parsedXML) {
      parsedXML = Array.isArray(parsedXML) ? parsedXML : [parsedXML];
    } else {
      parsedXML = [];
    }
  }

  return parsedXML;
}

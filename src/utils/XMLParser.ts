import { XMLParser as FastXMLParser } from 'fast-xml-parser';

export const xmlParser = async (xml: string) => {
  return new FastXMLParser().parse(xml);
}
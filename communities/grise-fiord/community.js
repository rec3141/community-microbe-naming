// Grise Fiord (Nunavut): microbes from the 2025 Queen Elizabeth Islands expedition.
// The page reads window.COMMUNITY; see communities/_template/community.js for each field.
// TODO (community): the Inuktitut place name and its spelling (often published as Aujuittuq,
// ᐊᐅᔪᐃᑦᑐᖅ; not yet confirmed), which name to lead with, how to describe the sampling area,
// and the dictionary and permission to use it.
window.COMMUNITY = {
  id: 'grise-fiord',
  title: 'Grise Fiord Microbes · Naming Workshop',
  brand: 'Grise Fiord Microbes',
  placeName: 'Grise Fiord',
  nativeName: '',                   // TODO: Inuktitut name, as the community writes it
  englishName: 'Grise Fiord, Nunavut',
  localLabel: 'QEI',                // "an average QEI sample"; TODO: agree on a better label
  foundWhere: 'in the sea around the Queen Elizabeth Islands',
  habitats: {marine: 'straits, sounds and fjords of the Queen Elizabeth Islands', freshwater: ''},
  language: 'Inuktitut',
  languageNative: 'ᐃᓄᒃᑎᑐᑦ',
  scriptName: 'syllabics',
  wordExamples: ['ice', 'siku', 'ᓯᑯ'],
  meaningExample: 'Grise Fiord',
  dictionarySourceFilter: '',       // TODO: set once the North Baffin word list is chosen
  dictionaryCreditHtml: 'TODO: North Baffin (North Qikiqtaaluk) Inuktitut word list and its credit.',
  shapeGenes: {},
  knownGenusGender: {},
  minCompleteness: 90,
  maxContamination: 5,
};

// Queen Elizabeth Islands (Nunavut): microbes from the 2025 QEI expedition.
// Kept free of any one community: the workshop may be held in Grise Fiord, Resolute or elsewhere.
// The page reads window.COMMUNITY; see communities/_template/community.js for each field.
// TODO (community, once the host is known): place names in Inuktitut and their spelling,
// how to describe the sampling area, and the dictionary and permission to use it.
window.COMMUNITY = {
  id: 'qei',
  title: 'Queen Elizabeth Islands Microbes · Naming Workshop',
  brand: 'Queen Elizabeth Islands Microbes',
  placeName: 'the Queen Elizabeth Islands',
  nativeName: '',                   // TODO: Inuktitut name, as the host community writes it
  englishName: 'Queen Elizabeth Islands, Nunavut',
  localLabel: 'QEI',                // "an average QEI sample"
  foundWhere: 'in the sea around the Queen Elizabeth Islands',
  habitats: {marine: 'straits, sounds and fjords of the Queen Elizabeth Islands', freshwater: ''},
  language: 'Inuktitut',
  languageNative: 'ᐃᓄᒃᑎᑐᑦ',
  scriptName: 'syllabics',
  wordExamples: ['ice', 'siku', 'ᓯᑯ'],
  meaningExample: 'the Queen Elizabeth Islands',
  dictionarySourceFilter: '',       // TODO: set once the word list is chosen
  dictionaryCreditHtml: 'TODO: Inuktitut word list and its credit, chosen with the host community.',
  shapeGenes: {},
  knownGenusGender: {},
  minCompleteness: 90,
  maxContamination: 5,
};

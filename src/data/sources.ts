// Public sources of the facts on the site. The full record is in CREDITS.md
export const sources = {
  arokara: {
    name: "InterAmerican Coffee",
    url: "https://interamericancoffee.com/papua-new-guinea-arokara/",
  },
  baroida: {
    name: "Sucafina",
    url: "https://sucafina.com/na/offerings/baroida-estate-washed",
  },
  country: {
    name: "Sucafina",
    url: "https://www.sucafina.com/na/origins/papua-new-guinea",
  },
  ift: {
    name: "Institute of Food Technologists",
    url: "https://www.ift.org/food-technology-magazine/how-coffee-is-processed",
  },
  fao: {
    name: "FAO",
    url: "https://www.fao.org/4/ae939e/ae939e08.htm",
  },
  cic: {
    name: "Coffee Industry Corporation",
    url: "https://www.cic.org.pg/wp-content/uploads/2021/08/APPENDIX-4.pdf",
  },
  ico: {
    name: "International Coffee Organization",
    url: "https://ico.org/documents/cy2019-20/icc-102-9-r2e-rules-certificates-origin.pdf",
  },
  customs: {
    name: "PNG Customs Service",
    url: "https://customs.gov.pg/trade/export_procedures",
  },
  quarantine: {
    name: "NAQIA",
    url: "https://unctad.org/system/files/non-official-document/TAB_31.05.22_National_Agriculture_Quarantine_and_Inspection_Authority.pdf",
  },
  lae: {
    name: "Logistics Cluster",
    url: "https://d10.dlca.logcluster.org/node/5183",
  },
};

export type SourceKey = keyof typeof sources;

// The license of the heights asks for this exact text, in English in every language
export const reliefCredit =
  "Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved. The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30.";

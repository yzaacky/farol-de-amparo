export interface InstitutionConfig {
projectName: string;
slogan: string;
partnerInstitution: {
    name: string;
    type: string;
    responsiblePerson: string;
    cityState: string;
    address: string;
    phone: string;
    website: string;
    workingHours: string;
};
extensionProject: {
    university: string;
    course: string;
    studentName: string;
    ods: string;
};
emergencyNumbers: {
    police: string;
    womenCentral: string;
    humanRights: string;
};
lastRevisionDate: string;
}

export const institutionConfig: InstitutionConfig = {
projectName: "Farol de Amparo",
slogan: "Informação, proteção e caminhos para pedir ajuda.",

partnerInstitution: {
    name: "ATBL (Artefatos Técnicos de Borracha Ltda)",
    type: "Artefatos técnicos de borracha",
    responsiblePerson: "Fábio Sales",
    cityState: "Niterói/RJ",
    address: "R. Marechal Deodoro, 114 - 116 / 118 - Centro, Niterói - RJ, 24030-060",
    phone: "02135276700",
    website: "http://www.atbl.com.br/",
    workingHours: "Seg a quinta: 8 as 17:30; sexta das 8 as 17"
},

extensionProject: {
    university: "UNIASSELVI - Centro Universitário Leonardo da Vinci",
    course: "Análise e Desenvolvimento de Sistemas",
    studentName: "Izaack Pires de Souza",
    ods: "ODS 16 - Paz, Justiça e Instituições Eficazes (ONU)"
},

emergencyNumbers: {
    police: "190",
    womenCentral: "180",
    humanRights: "100"
},

lastRevisionDate: "08/12/2026"
};
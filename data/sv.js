const swedishData = { 
  profile: {
    name: "Björn Dahlman",
    initials: "BD",
    title: "Högskoleingenjör i elektroteknik",
    email: "bjorn.k.dahlman@gmail.com",
    presentation: "Högskoleingenjör i elektroteknik med kompetens inom telekom, fordonsindustri och teknisk provning. Erfarenhet av felsökning och systemanalys, kompletterat med fördjupningskurser inom elektronikkonstruktion och högspänningsteknik."
  },
  skills: ["AutoCAD", "Python", "Matlab", "C/C++", "VHDL / FPGA", "Visual Studio", "National Instruments", "RF-system", "Inbyggda system", "Fordonsteknik", "Telekommunikation"],
  education: [
    {
      school: "Chalmers Tekniska Högskola",
      program: "Högskoleingenjör Elektroteknik 180 hp",
      years: "",
      description: "Kurser inom elektronik, telekommunikation, signalbehandling, programmering, styrsystem, mikrovågsteknik och inbyggda system."
    },
    {
      school: "Chalmers - Göteborgs Universitet",
      program: "Vidareutbildning 112.5 hp",
      years: " - 2026",
      description: [
        "Inbyggda System i FPGA 7.5 hp<br><em style='opacity: 0.8;'>Konstruktion av inbyggda system med mjuka CPU:er och RTOS</em>",
        "Digital Elektronikkonstruktion i VHDL 7.5 hp<br><em style='opacity: 0.8;'>Digital hårdvarukonstruktion och FPGA-programmering i VHDL</em>",
        "Elektronikkonstruktion 7.5 hp<br><em style='opacity: 0.8;'>Kretskortsdesign och schemaritning i CAD</em>",
        "Högspänningsteknik 7.5 hp<br><em style='opacity: 0.8;'>Högspänningsprovning, elektrisk fältanalys, isolationskoordinering och ställverkssäkerhet</em>",
        "Kärnkraftssäkerhet 7.5 hp<br><em style='opacity: 0.8;'>Reaktorfysik, djupförsvar och barriärer, transientanalys samt säkerhetsbedömning</em>",
        "Affärsplanering för snabbväxande Startups 7.5 hp<br><em style='opacity: 0.8;'>Kommersialisering av startups, kundvärdeskapande, affärsmodellering och riskanalys</em>",
        "Strålningsfysik 7.5 hp<br><em style='opacity: 0.8;'>Joniserande strålnings växelverkan, detektorprinciper, dosimetri och strålskydd</em>",
        "Elektrisk Mätteknik 7.5 hp<br><em style='opacity: 0.8;'>Sensorsystem, störningsavkoppling, instrumentförstärkare och signalinsamling med AD-omvandlare</em>",
        "C++/C Programmering 22.5 hp<br><em style='opacity: 0.8;'>Automatiserade mätsystem, instrumentstyrning, bussprotokoll och DAQ-programmering</em>",
        "Inbyggda system 30 hp<br><em style='opacity: 0.8;'>Hårdvarunära utveckling inom C, RTOS och CAN-nätverk</em>"
      ]
    },
    {
      school: "STF Ingenjörsutbildning AB",
      program: "Datatransmission & SDH Teknik",
      years: "",
      description: "Certifierad inom datatransmission med specialisering på SDH-nätverksdesign, drift och optisk felsökning på Marconi-plattformar (41/51 C, MSH 11/63/64) samt MV36/38-verktyg."
    },
    {
      school: "Lindholmens Gymnasium",
      program: "Fordonsteknik - Inriktning Personbil",
      years: "",
      description: "Fordonsteknik, service och felsökning med datorbaserad OBD-II-diagnostik och elektronik för underhåll av motor, bromsar och växellåda."
    },
    {
      school: "K3 - Karlsborg",
      program: "Militärtjänst - Jägarutbildning",
      years: "",
      description: '<img src="jagar_badge.jpg" alt="JÄGARE-märke" style="height: 18px; vertical-align: middle; margin-right: 5px;"> Militär jägarutbildning vid K3 med fokus på spaning och lagarbete.'
    }
  ],
  experience: [
    {
      title: "Anställning & Studier",
      company: "Västra Götalands län, Sverige",
      years: "2020 - 2026",
      description: "Fokus på professionell utveckling inom teknik och sjukvård, med genomförda fördjupningskurser i elektronikkonstruktion, högspänningsteknik och kärnkraftssäkerhet."
    },
    {
      title: "Ingenjör & Mekaniker",
      company: "Skandinavien, Europa",
      years: " - 2020",
      description: "Högskoleingenjör i elektroteknik (Chalmers) med inriktning mot elektroniska kommunikationssystem, kombinerat med praktisk erfarenhet inom fordonsmekanik, industriproduktion och jägartjänst."
    },
    {
      title: "Instruktör",
      company: "Hemvärnet",
      years: "10 år",
      description: "Instruktör inom Hemvärnet med erfarenhet av att utbilda förband för snabbinsatser och samordning i fält."
    }
  ],
  freetime: ["Sport", "Fritidsaktiviteter", "YouTube: 'Dalmanium'", "Programmering"]
};

let botChartInstance = null;
let stockChartInstance = null;
let appData;
let isSwedishPage = false;
let pathPrefix = "";
